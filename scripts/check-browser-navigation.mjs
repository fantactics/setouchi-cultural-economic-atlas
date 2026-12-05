// Mobile navigation smoke test on the published custom-domain site.
// Run after deployment, using Chrome already installed in the GitHub Actions runner.
import puppeteer from 'puppeteer-core';
import { access } from 'node:fs/promises';

const candidates=['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'];
let chrome;
for(const name of candidates){try{await access(name);chrome=name;break;}catch{}}
if(!chrome)throw Error('No Chrome executable for mobile navigation check');
const base='https://setouchi-atlas.pia2.org';
const checks=[
  ['/', '偶然出会う、3篇。'],
  ['/book/', '今日は、どの瀬戸内へ？'],
  ['/book/nature/', '自然環境から、瀬戸内を読む。'],
  ['/book/culture/', '文化・風習から、瀬戸内を読む。'],
  ['/book/kojima-from-cotton-to-jeans/', 'この風景から、次の問いへ。']
];
const browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const errors=[];
try {
  for (const [pathname,headline] of checks){
    const page=await browser.newPage();
    await page.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const res=await page.goto(base+pathname,{waitUntil:'domcontentloaded',timeout:45000});
    const state=await page.evaluate((expected)=>({
      expected:document.body.textContent.includes(expected),
      overflow:document.documentElement.scrollWidth>window.innerWidth+4,
      width:document.documentElement.scrollWidth,
      viewport:window.innerWidth,
      links:[...document.querySelectorAll('main a[href*="/book/"]')].length
    }),headline);
    if(res?.status()!==200 || !state.expected || state.overflow || state.links===0)
      errors.push({pathname,http:res?.status(),...state});
    console.log('MOBILE NAV',pathname,JSON.stringify({http:res?.status(),...state}));
    if(pathname==='/'){
      const readPicks=()=>page.evaluate(()=>Array.from(document.querySelectorAll('[data-home-random-grid] a[data-home-story]')).map(card=>({slug:card.dataset.homeStory,href:card.getAttribute('href'),title:card.querySelector('h3')?.textContent,img:card.querySelector('img')?.getAttribute('src')})));
      const first=await readPicks();
      await page.reload({waitUntil:'domcontentloaded',timeout:45000});
      const next=await readPicks();
      const valid=picks=>picks.length===3 && new Set(picks.map(p=>p.slug)).size===3 && picks.every(p=>p.href?.endsWith('/book/'+p.slug+'/')&&p.title&&p.img);
      if(!valid(first)||!valid(next)||first[0]?.slug===next[0]?.slug)errors.push({pathname,reason:'homepage random essay rotation failed',first,next});
      console.log('HOMEPAGE ROTATION',JSON.stringify({first:first.map(p=>p.slug),next:next.map(p=>p.slug)}));
      const input=await page.$('.atlas-search-input');
      if(!input)errors.push({pathname,reason:'search input missing'});
      else {
        await input.type('児島');
        const found=await page.waitForFunction(()=>document.querySelectorAll('.atlas-search-results a').length>0,{timeout:8000}).then(()=>true).catch(()=>false);
        const match=found && await page.$eval('.atlas-search-results',el=>el.textContent.includes('児島'));
        if(!match)errors.push({pathname,reason:'search did not return Kojima essays'});
        console.log('MOBILE SEARCH 児島',match?'PASS':'FAIL');
      }
    }
    await page.close();
  }

  // The article lead is a direct sibling of the reading column, not a child.
  // Check both viewport classes so an inherited margin reset cannot shift it
  // to the left while the header and article body remain centred.
  for (const width of [390,1280]){
    const page=await browser.newPage();
    await page.setViewport({width,height:850,deviceScaleFactor:1});
    const pathname='/book/kojima-from-cotton-to-jeans/';
    const res=await page.goto(base+pathname,{waitUntil:'domcontentloaded',timeout:45000});
    const geometry=await page.evaluate(()=>{
      const lead=document.querySelector('.book-article-dek.reader-essay-opening-lead');
      const wrapper=document.querySelector('article.book-article');
      if(!lead || !wrapper)return {found:false};
      const a=lead.getBoundingClientRect();
      const b=wrapper.getBoundingClientRect();
      return {found:true,leadLeft:a.left,leadRight:a.right,leadWidth:a.width,
        articleCenter:b.left+b.width/2,leadCenter:a.left+a.width/2,
        marginLeft:getComputedStyle(lead).marginLeft,
        marginRight:getComputedStyle(lead).marginRight};
    });
    const centered=geometry.found && Math.abs(geometry.articleCenter-geometry.leadCenter)<4;
    if(res?.status()!==200 || !centered)errors.push({pathname,width,http:res?.status(),geometry,reason:'essay opening lead not centred'});
    console.log('ESSAY LEAD ALIGNMENT',width,centered?'PASS':'FAIL',JSON.stringify(geometry));
    await page.close();
  }

  // Both the native Markdown schematic and photographs must open in place.
  for(const width of [390,1280]){
    const page=await browser.newPage();
    await page.setViewport({width,height:850,deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390});
    const pathname='/book/rokko-natural-ice/';
    await page.goto(base+pathname,{waitUntil:'domcontentloaded',timeout:45000});
    for(const selector of ['.book-hero-photo img','.markdown-essay-body figure.atlas-explanatory-diagram img','.markdown-essay-body figure:not([class]) img']){
      const image=await page.$(selector);
      if(!image){errors.push({pathname,width,selector,reason:'image missing'});continue;}
      await image.evaluate(el=>el.scrollIntoView({block:'center'}));
      await page.waitForFunction(sel=>{
        const el=document.querySelector(sel);
        if(!el)return false;
        const r=el.getBoundingClientRect();
        return r.width>0 && r.height>0 && el.complete && el.naturalWidth>0;
      },{timeout:20000},selector);
      await image.click();
      const opened=await page.waitForFunction(()=>document.querySelector('#essay-image-lightbox')?.open===true,{timeout:5000}).then(()=>true).catch(()=>false);
      if(!opened){errors.push({pathname,width,selector,reason:'image did not open'});continue;}
      const valid=await page.evaluate(()=>{
        const dialog=document.querySelector('#essay-image-lightbox');
        const img=dialog.querySelector('[data-image-preview]');
        return !!img.getAttribute('src') && !!dialog.querySelector('[data-image-original]').href;
      });
      if(!valid)errors.push({pathname,width,selector,reason:'lightbox source missing'});
      await page.click('[data-image-zoom]');
      if(!await page.$eval('[data-image-view]',el=>el.classList.contains('is-zoomed')))errors.push({pathname,width,selector,reason:'extra zoom failed'});
      if(selector.includes('atlas-explanatory-diagram')){
        // Capture the actual PNG blob handed to the browser download action.
        // Validate its signature, size, aspect ratio and requested filename.
        await page.evaluate(()=>{
          window.__atlasPngResult=null;
          const create=URL.createObjectURL.bind(URL);
          const blobs=new Map();
          URL.createObjectURL=blob=>{const url=create(blob);blobs.set(url,blob);return url;};
          const click=HTMLAnchorElement.prototype.click;
          HTMLAnchorElement.prototype.click=function(){
            if(!this.download?.endsWith('.png')||!blobs.has(this.href))return click.call(this);
            const filename=this.download;
            const blob=blobs.get(this.href);
            blob.arrayBuffer().then(buffer=>{
              const bytes=new Uint8Array(buffer);
              const data=new DataView(buffer);
              window.__atlasPngResult={filename,type:blob.type,signature:[...bytes.slice(0,8)].join(','),width:data.getUint32(16),height:data.getUint32(20),size:blob.size};
            });
          };
        });
        await page.click('[data-image-save-png]');
        const saved=await page.waitForFunction(()=>window.__atlasPngResult!==null,{timeout:20000}).then(()=>true).catch(()=>false);
        const png=await page.evaluate(()=>window.__atlasPngResult);
        const pngOk=saved && png?.type==='image/png' && png.signature==='137,80,78,71,13,10,26,10' && png.filename==='setouchi-atlas-rokko-ice-system.png' && png.width===2400 && Math.abs(png.height/png.width-688/1120)<.015 && png.size>1000;
        if(!pngOk)errors.push({pathname,width,selector,reason:'PNG save failed or diagram aspect ratio changed',png});
        console.log('ESSAY DIAGRAM PNG',width,pngOk?'PASS':'FAIL',JSON.stringify(png));
      }
      await page.click('[data-image-close]');
      if(await page.$eval('#essay-image-lightbox',el=>el.open))errors.push({pathname,width,selector,reason:'lightbox did not close'});
      console.log('ESSAY IMAGE ZOOM',width,selector,valid?'PASS':'FAIL');
    }
    await page.close();
  }
} finally {await browser.close();}
if(errors.length){console.error('Mobile navigation failures',JSON.stringify(errors));process.exitCode=1;}
else console.log('Mobile navigation: 5 routes and homepage search passed.');
