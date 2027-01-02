/**
 * 自然条件タグ / NATURAL ENVIRONMENT TAGS
 *
 * Reader-facing tags describe the physical or ecological circumstances behind
 * a landscape, NEVER the business, food, land-use decision or place name.
 *
 * Tags are generated from an editorially controlled vocabulary using the
 * article's lead, headings and prose. A few reviewed story anchors prevent
 * important but implicit natural conditions from being missed or mis-ranked.
 *
 * This is deterministic build-time generation: no API, personal data or
 * unreliable browser-side AI call. New essays are scanned automatically.
 * For ambiguous or merely incidental mentions, omit tags rather than guess.
 */
export const naturalConditionRules = [
  {tag:'風穴',pattern:/風穴|岩塊.{0,10}冷気/},
  {tag:'気温差',pattern:/気温差|昼夜の温度差|昼夜の気温差/},
  {tag:'結氷',pattern:/結氷|天然氷|氷が張/},
  {tag:'隆起',pattern:/山地.{0,10}隆起|隆起した山|地盤の隆起|隆起運動/},
  {tag:'地下水',pattern:/地下水|裂罅水|岩盤の割れ目を流れ/},
  {tag:'温泉',pattern:/非火山性温泉|温泉の湧出|温泉水|温泉が湧|温泉が止/},
  {tag:'断層',pattern:/断層|破砕帯/},
  {tag:'地殻変動',pattern:/地殻変動|地殻の変形|岩盤が.{0,10}膨張|地震による隆起|南海地震/},
  {tag:'火山', pattern:/火山活動|火山岩|溶岩|噴火/},
  {tag:'軟水', pattern:/軟水|鉄分.*少な.*水|ミネラル.*少な.*水/},
  {tag:'少雨', pattern:/少雨|雨量が少な|雨が少な|降水量が少な|降水量は少な|水不足が続|乾燥した気候/},
  {tag:'雨陰', pattern:/雨陰|山地が雨雲を|山が雨を遮|雨雲を遮|湿った風を遮|山で雨を降らせ/},
  {tag:'急流', pattern:/急流|河川の急流|川は短く.*急|急な川|川.{0,14}勾配が急/},
  {tag:'波浪', pattern:/波浪|波の強さ|打ち寄せる波|波を受け|波が荒い|波の影響/},
  {tag:'潮汐', pattern:/潮汐|干満|満潮|干潮|満ち潮|引き潮|潮の満ち引き|潮位|潮待ち|潮が引く|潮が満ちる/},
  {tag:'西風', pattern:/西風|西から吹く風|強い西風/},
  {tag:'季節風', pattern:/季節風|冬の風|北西風|偏西風|風待ち|季節による風/},
  {tag:'砂浜', pattern:/砂浜|海浜侵食|海岸侵食|浜幅|養浜/},
  {tag:'漂砂', pattern:/漂砂|沿岸漂砂|沿岸方向.{0,10}砂.{0,8}移動|砂の収支/},
  {tag:'干潟', pattern:/干潟|干出する砂泥|砂泥の浅瀬|干潮時の砂浜/},
  {tag:'遠浅', pattern:/遠浅|浅瀬|浅い海|浅い砂底|浅い磯/},
  {tag:'砂底', pattern:/砂底|砂地|砂泥底|海底の砂/},
  {tag:'砂礫底', pattern:/砂礫底|粗い砂礫|砂礫の海底|礫場|貝殻混じりの粗砂礫/},
  {tag:'岩礁', pattern:/岩礁|岩場|岩の隙間|岩に付着|岩の割れ目/},
  {tag:'水温', pattern:/水温|海水温|高水温|温度躍層/},
  {tag:'黒潮', pattern:/黒潮|暖流の流れ込|太平洋由来の海水/},
  {tag:'海水交換', pattern:/海水の入れ替|海水が入れ替|水の入れ替わり|海水交換|潮による交換|水が滞り|潮の交換/},
  {tag:'河口', pattern:/河口|河川が流れ込|川が流れ込|川の水が流れ込|川から届く|川から運ばれ|河川から入る/},
  {tag:'栄養塩', pattern:/栄養塩|窒素やリン|窒素とリン|海の栄養|栄養を運ぶ|栄養が流れ込/},
  {tag:'植物プランクトン', pattern:/植物プランクトン|海のプランクトン/},
  {tag:'アマモ場', pattern:/アマモ場|アマモの藻場|アマモが育つ/},
  {tag:'多島海', pattern:/多島海|島々がつくる|多くの島|島が重な|島々に囲まれ|島と島の間/},
  {tag:'岬', pattern:/岬|岬状|海へ突き出す丘|海に突き出した山/},
  {tag:'入り江', pattern:/入り江|入江|入り組んだ湾|湾奥|深い湾|内湾/},
  {tag:'海峡', pattern:/海峡|紀伊水道|豊後水道|来島海峡|関門海峡/},
  {tag:'リアス海岸', pattern:/リアス海岸|リアス式海岸|リアス地形/},
  {tag:'斜面', pattern:/急斜面|傾斜地|山の斜面|斜面の畑|斜面を開|斜面に築|傾斜の強い土地/},
  {tag:'日照', pattern:/日照|日射|太陽の光|日当たり|陽当たり|日差し|晴天|晴れの日|晴れた日|晴天率/},
  {tag:'潮風', pattern:/潮風|海風|潮を含んだ風/},
  {tag:'洪水', pattern:/洪水|氾濫|増水|決壊|水害|川があふれ/},
  {tag:'地質', pattern:/花崗岩|風化した岩|地質|岩質|地層|石灰岩|火山岩/},
  {tag:'鉱床', pattern:/鉱床|鉱脈|地下の銅|銅鉱石ができ|銅の鉱石/},
  {tag:'土壌', pattern:/土壌|土質|砂質土|粘土質|水はけのよい土/},
  {tag:'塩分', pattern:/塩分|塩分濃度|汽水|汽水域/},
  {tag:'津波', pattern:/津波|津波浸水|津波被害|津波リスク/},
  {tag:'台風', pattern:/台風|暴風雨|高潮/},
  {tag:'砂州・砂嘴', pattern:/砂州|砂嘴|砂の堆積で海岸に伸びる|細長い砂の土地/},
  {tag:'潟湖', pattern:/潟湖|ラグーン|砂州.{0,20}囲.{0,10}水域/},
  {tag:'陸繋島', pattern:/陸繋島|トンボロ|陸続き.{0,12}島/},
  {tag:'花崗岩',pattern:/花崗岩/},
  {tag:'真砂土',pattern:/真砂土|マサ土|まさ土/},
  {tag:'土石流',pattern:/土石流/},
  {tag:'海底地形',pattern:/海釜|海底地形|海底の凹地/},
  {tag:'植生',pattern:/植生|樹種構成|二次林/},
  {tag:'アカマツ林',pattern:/アカマツ林|マツ林|松林/},
  {tag:'アベマキ',pattern:/アベマキ/},
  {tag:'植生遷移',pattern:/植生遷移|森林の遷移|広葉樹林へ|遷移が進/},
];
export const naturalConditionVocabulary=naturalConditionRules.map(({tag})=>tag);

// Editorial anchors: main natural causes, not all incidental nature nouns.
// These are checked when the essay is revised; automatic matching supplies
// additional tags for new and updated essays.
export const naturalConditionAnchors = {
  'abemaki-japanese-cork': ['アベマキ','植生'],
  'okayama-igusa-fields-to-hanagoza':['少雨','土壌'],
  'kurushima-tides-and-navigation':['潮流','海峡','潮汐'],
  'setouchi-tidal-power':['潮流','海峡','潮汐'],
  'setouchi-tidal-ai-data-centers':['潮流','海峡'],
  'naoshima-water-across-sea':['少雨'],
  'akitsu-saijo-soft-water-sake':['軟水'],
  'miyajima-visitor-tax':[],
  'oyster-shells-after-the-meal':[],
  'oyster-shells-where-they-go':[],
  'tadano-shido-industrial-ecosystem':[],
  'miura-matsuyama-small-boiler-revolution':[],
  'after-the-solar-farm':['洪水'],
  'setouchi-beach-sand-budget':['砂浜','漂砂','河口'],
  'izumi-sanuki-mountain-chain':['地質','断層','海峡','海底地形'],
  'takahachi-wind-cave-silkworms':['風穴','気温差'],
  'rokko-natural-ice':['気温差','結氷'],
 'sanuki-plain-islands':['火山','隆起','多島海'],
 'sanuki-fuji-erosion':['花崗岩','火山','斜面'],
  'ritsurin-garden-hydrology':['地下水','少雨','洪水'],
  'granite-soils-peach-olive':['花崗岩','真砂土','土石流'],
  'setouchi-250-submarine-caldrons':['海底地形','潮流','海峡'],
  'kashino-sunken-pension-village':['地下水','潮汐','洪水'],
  'salt-fields-fuel-supply-landscape':['少雨','日照','土壌'],
  'salt-fuel-pine-forests':['アカマツ林','植生遷移','植生'],
  'nada-fushimi-watermill-rice-polishing':['隆起','急流','河口'],
  'busshozan-onsen-buried-volcano':['火山','温泉','地下水'],
  'dogo-onsen-earthquakes-and-yukito':['温泉','断層','地殻変動'],
  'sanukite-stone-soundscape':['火山','地質'],
  'omishima-mountains-and-sea-faith':['多島海','岬','潮流'],
  'setouchi-sea-gods-and-power':['多島海'],
  'iwagi-salt-pans-to-shrimp-ponds':['塩分','潮汐','日照'],
  'ushimado-nagahama-kinkai-two-reclaimed-landscapes':['塩分','干潟','土壌'],
  'chichibugahama-sky-in-tide':['砂浜','潮汐','遠浅'],
  'ogushi-theatron-sea-as-stage':['岬','少雨','多島海'],
  'tatsuno-water-castle-and-soy-sauce':['軟水','斜面'],
  'tatara-bridge-citrus-seasons':['少雨','日照','斜面'],
  'awaji-onion-rice-field':['少雨','日照'],
  'sanuki-store-the-rain':['少雨','急流','雨陰'],
  'kojima-from-cotton-to-jeans':['干潟','少雨'],
  'ports-that-needed-waiting':['潮汐','季節風'],
  'imabari-why-shipbuilding':['潮流','入り江'],
  'niihama-after-copper':['鉱床','斜面'],
  'shodoshima-open-island':[],
  'shodoshima-somen-to-sesame-oil':['少雨','季節風','日照'],
  'faith-as-transport-map':['潮汐','季節風'],
  'iwakuni-river-city':['洪水','急流'],
  'onomichi-capital-to-culture-and-ships':['海峡','斜面'],
  'takehara-salt-capital-to-townscape':['日照','干潟','潮汐'],
  'mitarai-economy-of-waiting':['潮汐','季節風'],
  'yanai-trade-profit-to-whitewalls':['河口'],
  'mihara-castle-to-multimodal-city':['河口','斜面'],
  'matsuyama-three-centers-one-city':['砂州・砂嘴','遠浅','西風'],
  'hiketa-castle-port-town':['砂州・砂嘴','陸繋島','潟湖'],
  'ako-after-salt-fields':['日照','干潟','潮汐'],
  'takamatsu-sea-castle-to-gateway':['河口','砂州・砂嘴','遠浅'],
  'tai-meshi-two-seas':['潮流','黒潮','リアス海岸'],
  'shimotsui-tako-meshi':['潮流','岩礁'],
  'shimonoseki-resource-made-by-market':['砂礫底','潮流','海峡'],
  'oysters-taste-of-small-seas':['河口','栄養塩','海水交換'],
  'hijiki-tidal-time':['潮汐','岩礁'],
  'mikan-slope-and-varieties':['斜面','日照','少雨'],
  'sea-bream-scales-to-collagen':['リアス海岸','黒潮'],
  'fish-waste-to-feed-and-citrus':['リアス海岸','斜面'],
  'olive-pomace-to-cattle':['少雨','日照','土壌'],
  'soy-sauce-lees-to-chomeiso':['潮風'],
  'ibuki-fat-sardines-revalued':['潮流','栄養塩'],
  'citrus-pomace-cascade':['斜面','日照'],
  'kinkai-salt-field-to-solar':['干潟','日照'],
  'sakaide-salt-fields-to-industry':['干潟','潮汐'],
  'ako-salt-fields-to-city':['干潟','潮汐'],
  'sawara-spring-two-gates':['水温','海峡'],
  'kada-sea-bream-one-line':['潮流','海峡'],
  'kitan-strait-tai-to-shirasu':['潮流','海峡'],
  'kada-sea-bream-distribution-ecosystem':['潮流','海峡'],
  'kada-steel-data-center-transition':['津波','河口'],
  'shimotsui-hijiki-peperoncino':['潮流','波浪','岩礁'],
  'tomo-two-act-tidal-port':['潮汐','季節風'],
  'gangi-tide-port-functions':['潮汐'],
  'jinori-okinori-navigation-system':['潮汐','季節風'],
  'setouchi-shrimp-middle-layer':['潮汐','河口','塩分'],
  'setouchi-life-year':['水温','干潟','アマモ場'],
  'setouchi-itinerant-trade-boats':['斜面','潮汐','季節風'],
  'setouchi-ship-materials':['多島海'],
  'niboshi-shirasu-two-food-cultures':['海峡','水温'],
  'kojima-island-infrastructure-per-capita':['多島海','斜面'],
  'what-cyclists-leave-behind':['多島海','斜面','日照'],
  'farmland-or-solar':['日照'],
  'kojima-island-cycling-without-consumption':['多島海'],
  'kojima-island-bubble-villas-second-life':['多島海']
};
// 潮流 (seawater) and 急流 (river) are distinct physical conditions.
naturalConditionRules.push({tag:'潮流',pattern:/潮流|潮の流れ|海流|流れの速い海|激しい潮/});
naturalConditionVocabulary.push('潮流');

// Terms can appear in unrelated contexts: e.g. soy-sauce salinity is not
// a marine salinity condition, and a fishing port's strait is not always a
// causal natural condition for an essay about commercial branding.
const excludedBySlug={
  'soy-sauce-lees-to-chomeiso':['塩分'],
  'fish-waste-to-feed-and-citrus':['海峡'],
  'kojima-jeans-circular-economy':['少雨']
};


// Reader-facing taxonomy: broad tags are used for discovery, not to mirror
// every specialized geomorphological term. Keep scientific terms as search aliases.
// 砂州・砂嘴 groups related depositional landforms; 陸繋島 and 潟湖 describe distinct
// resulting landforms, and 砂浜/干潟 remain separate environments.
// More-specific tags take precedence over redundant generic labels.
const subordinateTags={
  '花崗岩':['地質'],
  '火山':['地質'],
  'アカマツ林':['植生'],
  'アベマキ':['植生'],
  '植生遷移':['植生'],
  '砂礫底':['砂底'],
};

const articleParts = (article) => ({
  lead:String(article?.lead||'')+' '+String(article?.subtitle||''),
  headings:(article?.sections||[]).map((s)=>String(s.heading||'')),
  paragraphs:(article?.sections||[]).flatMap((s)=>(s.paragraphs||[]).map((p)=>typeof p==='string'?p:String(p?.text||'')))
});

/**
 * Extract up to three core natural conditions for a reader-facing essay.
 * Prioritized editorial anchors plus high-signal matches in the narrative.
 * Return [] for essays without substantiated environmental evidence.
 */
export const getNaturalConditionTags=(article, limit=3)=>{
  if(!article) return [];
  const parts=articleParts(article);
  const vocabulary=new Set(naturalConditionVocabulary);
  const excluded=new Set(excludedBySlug[article.slug]||[]);
  const curated=Object.hasOwn(naturalConditionAnchors,article.slug);
  const anchors=(naturalConditionAnchors[article.slug]||[]).filter((t)=>vocabulary.has(t)&&!excluded.has(t));
  // A reviewed selection is authoritative, including an intentional empty list:
  // mentioning a place or natural phenomenon does not make it a causal condition.
  if(curated) return [...new Set(anchors)].slice(0,Math.max(0,limit));
  const candidates=naturalConditionRules.map(({tag,pattern},index)=>{
    const headingMatches=parts.headings.filter((x)=>pattern.test(x)).length;
    const paragraphMatches=parts.paragraphs.filter((x)=>pattern.test(x)).length;
    const score=(pattern.test(parts.lead)?4:0)+Math.min(headingMatches,2)*3+Math.min(paragraphMatches,5);
    return {tag,score,index};
  }).filter((x)=>x.score>=4 && !anchors.includes(x.tag) && !excluded.has(x.tag))
    .sort((a,b)=>b.score-a.score||a.index-b.index);
  const selected=[...new Set([...anchors,...candidates.map((x)=>x.tag)])];
  const redundant=new Set(selected.flatMap(tag=>subordinateTags[tag]||[]));
  return selected.filter(tag=>!redundant.has(tag)).slice(0,Math.max(0,limit));
};

export const naturalConditionTagIndex=(articles)=>{
  const index=new Map();
  for(const article of articles||[]){
    for(const tag of getNaturalConditionTags(article)){
      if(!index.has(tag))index.set(tag,[]);
      index.get(tag).push(article);
    }
  }
  return [...index.entries()].map(([tag,essays])=>({tag,essays}))
    .sort((a,b)=>b.essays.length-a.essays.length||a.tag.localeCompare(b.tag,'ja'));
};
