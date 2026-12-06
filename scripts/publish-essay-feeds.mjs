// Run on the final canonical artifacts for each ATLAS. Only actual indexed
// Article pages are used; drafts, redirects and navigation pages never enter RSS.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const xml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const unxml=value=>value.replace(/&amp;/g,'&');
const validDate=s=>typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
export function publishEssayFeeds({root,origin,name,sitemapFile}){
  const path=join(root,sitemapFile);
  let sitemap=readFileSync(path,'utf8');
  const articles=[];
  const seen=new Set();
  sitemap=sitemap.replace(/<url>[\s\S]*?<\/url>/g,entry=>{
    const loc=entry.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1];
    if(!loc)return entry;
    const url=unxml(loc);
    if(!url.startsWith(origin+'/'))return entry;
    const slug=new URL(url).pathname.match(/^\/book\/([a-z0-9-]+)\/$/)?.[1];
    if(!slug || seen.has(slug))return entry;
    const htmlPath=join(root,'book',slug,'index.html');
    if(!existsSync(htmlPath))return entry;
    const html=readFileSync(htmlPath,'utf8');
    if(/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html))return entry;
    if(!/<article\b[^>]*class="[^"]*(?:book-article|atlas-shared-essay)\b/.test(html))return entry;
    const json=html.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    if(!json)return entry;
    let article;try{article=JSON.parse(json);}catch{return entry;}
    if(article['@type']!=='Article'||article.url!==url||!article.headline)return entry;
    const date=validDate(article.dateModified)?article.dateModified:validDate(article.datePublished)?article.datePublished:null;
    if(!date)return entry;
    seen.add(slug);
    articles.push({url,title:article.headline,description:article.description||'',date});
    return entry.replace(/<lastmod>[\s\S]*?<\/lastmod>/g,'').replace('</url>','<lastmod>'+date+'</lastmod></url>');
  });
  writeFileSync(path,sitemap);
  articles.sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url));
  const recent=articles.slice(0,20);
  const feedUrl=origin+'/rss.xml';
  const item=entry=>'<item><title>'+xml(entry.title)+'</title><link>'+xml(entry.url)+'</link><guid isPermaLink="true">'+xml(entry.url)+'</guid><description>'+xml(entry.description)+'</description><pubDate>'+new Date(entry.date+'T00:00:00+09:00').toUTCString()+'</pubDate></item>';
  const rss='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>'+xml(name+'｜新着・更新エッセイ')+'</title><link>'+xml(origin+'/')+'</link><description>'+xml('最近公開・更新されたエッセイをお届けします。')+'</description><language>ja</language><atom:link href="'+xml(feedUrl)+'" rel="self" type="application/rss+xml"/>'+(recent.length?'<lastBuildDate>'+new Date(recent[0].date+'T00:00:00+09:00').toUTCString()+'</lastBuildDate>':'')+'\n'+recent.map(item).join('\n')+'\n</channel></rss>\n';
  writeFileSync(join(root,'rss.xml'),rss);
  // A missing history in a shallow/failed checkout must be visible in CI rather
  // than silently replacing known update times with today's date.
  assert.ok(articles.length>0,name+' has no trustworthy dated articles; inspect Git history');
  assert.ok(recent.length<=20 && new Set(recent.map(x=>x.url)).size===recent.length);
  for(const entry of recent)assert.ok(sitemap.includes('<loc>'+xml(entry.url)+'</loc>') && rss.includes(xml(entry.url)));
  const homepage=readFileSync(join(root,'index.html'),'utf8');
  assert.ok(homepage.includes('application/rss+xml') && homepage.includes('href="/rss.xml"'),name+' RSS autodiscovery missing');
  console.log(name+': '+articles.length+' dated sitemap entries, '+recent.length+' RSS items.');
}
