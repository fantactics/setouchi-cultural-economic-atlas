// Per-essay source history, never the site-wide build/deployment clock.
import {execFileSync} from 'node:child_process';
import {existsSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {diagramGroups} from '../src/data/diagramGallery.js';
import {kiiDiagramGroups} from '../src/data/kiiDiagramGallery.js';
const output='.atlas-essay-revisions.json';
const git=(args,options={})=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:60000,...options}).trim();
const result={};
let complete=false;
try{
  if(git(['rev-parse','--is-shallow-repository'])==='true'){
    try{git(['fetch','--unshallow','--no-tags','origin']);}
    catch{console.warn('Full Git history unavailable; omit inferred dates instead of assigning checkout dates.');}
  }
  complete=git(['rev-parse','--is-shallow-repository'])==='false';
}catch{console.warn('Git history unavailable; only explicit editorial dates will be used.');}
if(!complete){writeFileSync(output,'{}\n');process.exit(0);}
const dateOf=(iso)=>{
  const time=Date.parse(iso);
  return Number.isFinite(time)?new Date(time+9*3600000).toISOString().slice(0,10):undefined;
};
const cache=new Map();
function lastChange(file,range){
  const key=file+(range?':'+range:'');
  if(cache.has(key))return cache.get(key);
  let date;
  try{
    const args=range?['log','-1','--format=%cI','--no-patch','-L',range+':'+file]:['log','-1','--format=%cI','--',file];
    date=dateOf(git(args));
  }catch{console.warn('No reliable history for '+key);}
  cache.set(key,date);return date;
}
function add(slug,date){
  if(date && (!result[slug] || date>result[slug]))result[slug]=date;
}
const mdSlugs=new Set();
for(const dir of ['src/content/essays','src/content/kii-essays']){
  for(const name of readdirSync(dir)){
    if(!name.endsWith('.md'))continue;
    const slug=name.slice(0,-3);
    mdSlugs.add(slug);add(slug,lastChange(join(dir,name)));
  }
}
// Some older SETOUCHI essays are still stored as objects in JS catalogues.
// Track an individual object's line history, never the entire shared catalogue.
const legacyFiles=['bookArticles','kadaEssays','kadaIndustryEssay','cycleTourismEssay','tomoTwoActPortEssay','portSystemEssays','niboshiShirasuEssay','setouchiSushiEssay','setouchiShrimpEssay','setouchiItinerantTradeBoatsEssay','setouchiShipMaterialsEssay','aiRegionalPlanningEssay','kojimaCircularEssay','kojimaIslandEssays','quageoSetouchiEssays','saltLandscapeNatureEssays','shimotsuiHijikiEssay'];
for(const name of legacyFiles){
  const file='src/data/'+name+'.js';
  if(!existsSync(file))continue;
  const lines=readFileSync(file,'utf8').split(/\r?\n/);
  for(let i=0;i<lines.length;i++){
    const match=lines[i].match(/^(\s*)(?:["']?slug["']?)\s*:\s*["']([a-z0-9-]+)["']/);
    if(!match || mdSlugs.has(match[2]))continue;
    const indent=match[1].length;
    let end=i+1;
    while(end<lines.length){
      const line=lines[end];
      if(line.trim() && line.match(/^\s*/)[0].length<indent && /^\s*[}\]]/.test(line))break;
      end++;
    }
    if(end>i+1 && end<lines.length)add(match[2],lastChange(file,(i+1)+','+end));
  }
}
for(const [groups,root] of [[diagramGroups,'public/images'],[kiiDiagramGroups,'public/kii/images']]){
  for(const item of groups.flatMap(group=>group.items)){
    // A newly added or substantively revised linked figure is part of the essay.
    const file=join(root,item.file);
    if(existsSync(file) && result[item.slug])add(item.slug,lastChange(file));
  }
}
writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log('ATLAS editorial revision dates: '+Object.keys(result).length+' essays; explicit publication dates remain separate.');
