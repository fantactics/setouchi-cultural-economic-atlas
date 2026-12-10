// Curated explanatory figures, not decorative illustrations. Add new diagrams here.
// The linked essay holds references and a fuller explanation of each diagram.
export const diagramGroups = [
  {
    "id": "landforms",
    "name": "地形・地質・地下水",
    "intro": "海岸線の変化、地中の水、目に見えない地質構造。",
    "items": [
{
  "id": "setouchi-uplift-belts",
  "file": "editorial/setouchi_uplift_belts_atlas.png",
  "slug": "shimanami-mountain-range",
  "place": "瀬戸内海",
  "title": "瀬戸内海をつくる、四つの隆起帯",
  "description": "北東―南西方向の隆起域と、その間にある灘・湾の配列。",
  "note": "隆起帯の線・幅は模式的な表示。断層や厳密な地質境界ではない。海岸線：GSHHG。",
  "width": 2898,
  "height": 1596,
  "sourceRefs": [
    1,
    3,
    9
  ],
  "sourceRelation": "出典・関連資料"
},
{
  "id": "setouchi-west-east-section",
  "file": "editorial/setouchi_west_east_section_atlas.png",
  "slug": "shimanami-mountain-range",
  "place": "瀬戸内海",
  "title": "瀬戸内海を横切る、四つの山並み",
  "description": "GEBCO 2026 Gridから抽出した約381kmの直線地形断面。",
  "note": "西を左、東を右に表示。垂直方向を強調。測線上の標高・水深であり、地下の地層構造ではない。",
  "width": 3200,
  "height": 2000,
  "sourceRefs": [
    5
  ],
  "sourceRelation": "出典"
},
{
  "id": "shimanami-mountain-range",
  "file": "editorial/shimanami_mountain_range_sw_ne_atlas.png",
  "slug": "shimanami-mountain-range",
  "place": "芸予諸島・今治・尾道",
  "title": "しまなみ山脈",
  "description": "今治側から尾道側への約50kmの直線地形断面。海の下まで続く島々の起伏。",
  "note": "GEBCO 2026 Gridに基づく。自転車道の縦断面ではない。大三島は測線外。狭い海峡は格子解像度の制約を受ける。",
  "width": 3255,
  "height": 1617,
  "sourceRefs": [
    5
  ],
  "sourceRelation": "出典"
},
{
  "id": "kii-shikoku-mirror",
  "file": "editorial/kii-shikoku-mirror.svg",
  "slug": "izumi-sanuki-mountain-chain",
  "place": "紀伊水道・淡路島",
  "title": "紀伊水道を挟んだ四国と紀伊半島の地形の対応",
  "description": "山脈・二つの吉野川・平野の対応を比較する。",
  "note": "厳密な線対称ではなく、地形の対応を示した概念図。",
  "width": 1120,
  "height": 748,
        "sourceRefs": [1,2,10],
        "sourceRelation": "関連資料"
},
{
  "id": "izumi-mountain-chain",
  "file": "editorial/izumi-mountain-chain.svg",
  "slug": "izumi-sanuki-mountain-chain",
  "place": "紀伊水道・淡路島",
  "title": "海を越えて続く山脈",
  "description": "讃岐山脈から諭鶴羽山地、友ヶ島を経て和泉山脈へ。GEBCO 2026 Gridに基づく陸海一体の地形断面。",
  "note": "垂直方向を強調。海峡・小島の細部は格子解像度の制約を受ける。地下の地層構造を示す図ではない。",
  "width": 1080,
  "height": 648,
  "sourceRefs": [
    11
  ],
  "sourceRelation": "出典"
},

{
  "id": "sanuki-landscape-section",
  "file": "editorial/sanuki-landscape-section.svg",
  "slug": "sanuki-plain-islands",
  "place": "讃岐・備讃瀬戸",
  "title": "山脈・平野・多島海の南北断面",
  "description": "隆起・残丘・堆積平野・海面上昇の位置関係。",
  "note": "概念図。実測断面ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [1,2],
        "sourceRelation": "関連資料"
},
{
  "id": "setouchi-seto-nada",
  "file": "editorial/setouchi-seto-nada.svg",
  "slug": "sanuki-plain-islands",
  "place": "讃岐・備讃瀬戸",
  "title": "瀬戸と灘の東西方向の起伏",
  "description": "相対的な隆起域と沈降域の配列。",
  "note": "概念図。実測断面ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [4],
        "sourceRelation": "関連資料"
},
{
  "id": "sanuki-valley-infill",
  "file": "editorial/sanuki-valley-infill.svg",
  "slug": "sanuki-fuji-erosion",
  "place": "讃岐・備讃瀬戸",
  "title": "侵食されても谷が成長しない仕組み",
  "description": "流水による下刻と崩積土による埋積を比較する。",
  "note": "概念図。実測断面ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [1],
        "sourceRelation": "出典"
},
{
  "id": "sanuki-volcanic-remnants",
  "file": "editorial/sanuki-volcanic-remnants.svg",
  "slug": "sanuki-fuji-erosion",
  "place": "讃岐・備讃瀬戸",
  "title": "硬い火山岩の分布と山容の違い",
  "description": "メサ・ビュート・火山岩頸を比較する。",
  "note": "概念図。実測断面ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [1],
        "sourceRelation": "出典"
},
      {
  "id": "daimyo-garden-water-types",
  "file": "editorial/daimyo-garden-water-types.svg",
  "slug": "ritsurin-garden-hydrology",
  "place": "高松・栗林公園",
  "title": "大名庭園の水文学的分類",
  "description": "自然湧水・河川導水・上水利用・潮入を比較する。",
  "note": "歴史的な取水方式の概念図。実測断面ではない。",
  "width": 1120,
  "height": 888,
        "sourceRefs": [6,7,8,9,10,11,12,13],
        "sourceRelation": "関連資料"
},
      {
  "id": "granite-olive-fan",
  "file": "editorial/granite-olive-fan.svg",
  "slug": "granite-soils-peach-olive",
  "place": "小豆島・西村",
  "title": "花崗岩の風化とオリーブ畑",
  "description": "真砂土の斜面から運ばれた砂礫が栽培適地を形成し、豪雨時には再び土砂が流れ込む。",
  "note": "形成過程の概念図。実測断面・災害経路の復元ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [3,6,9,11],
        "sourceRelation": "出典"
},
      {
        "id": "hiketa-tombolo-lagoon",
        "file": "editorial/hiketa-tombolo-lagoon.svg",
        "slug": "hiketa-castle-port-town",
        "place": "引田",
        "title": "砂がつくる二つの地形",
        "description": "砂州が島と陸をつなぎ、湾の一部を潟湖に変える。",
        "note": "形成過程の推定。年代・古い海岸線は未確定。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [8,13,14],
        "sourceRelation": "出典"
      },
      {
        "id": "hiketa-landscape",
        "file": "hiketa-sand-formation-diagram.svg",
        "slug": "hiketa-castle-port-town",
        "place": "引田",
        "title": "砂が変えた町と池の位置関係",
        "description": "城山・安戸池・町並みを一つの景観として眺める。",
        "note": "方位・川筋・土砂移動の経路を復元した図ではない。",
        "width": 1200,
        "height": 808,
        "sourceRefs": [8,13,14],
        "sourceRelation": "関連資料"
      },
      {
        "id": "kashino-water",
        "file": "editorial/kashino-water-balance.svg",
        "slug": "kashino-sunken-pension-village",
        "place": "牛窓・鹿忍",
        "title": "水没ペンション村に水がたまる仕組み",
        "description": "排水停止後の低地に、どこから水が入ってくるのか。",
        "note": "後背地・海側からの流入は独自の推定。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [7,8,9,10],
        "sourceRelation": "出典"
      },
      {
        "id": "dogo-earthquake",
        "file": "editorial/dogo-earthquake-water-pressure.svg",
        "slug": "dogo-onsen-earthquakes-and-yukito",
        "place": "道後",
        "title": "地震が温泉を止める仕組み",
        "description": "岩盤の体積変化と地下水圧の低下を通じて、湯の停止を理解する。",
        "note": "観測記録と水圧変化の説明モデル。地質断面は概略。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [3,5,6],
        "sourceRelation": "出典"
      },
      {
        "id": "busshozan-groundwater",
        "file": "editorial/busshozan-crater-groundwater.svg",
        "slug": "busshozan-onsen-buried-volcano",
        "place": "仏生山",
        "title": "地下にある水と、使える水",
        "description": "埋もれた陥没構造と、岩石の空隙・割れ目の違い。",
        "note": "地質断面は概略。温泉固有の熱源・水の起源は未特定。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,3,4,5],
        "sourceRelation": "出典"
      }
    ]
  },
  {
    "id": "sea",
    "name": "潮流・海底地形・生き物",
    "intro": "潮の向きや速さがつくる海の風景と、そこでの営み。",
    "items": [
{"id":"tidal-peak-times","file":"editorial/tidal-peak-times.svg","slug":"setouchi-tidal-power","place":"速吸瀬戸・備讃瀬戸・来島海峡","title":"海峡ごとに異なる最強流の時刻","description":"2026年12月25日午前の潮流推算を比較。","note":"実測・発電出力ではない。","width":1120,"height":688,"sourceRefs":[5],"sourceRelation":"関連資料"},
      {
        "id": "whirlpools",
        "file": "editorial/naruto-whirlpool-seafloor.svg",
        "slug": "setouchi-250-submarine-caldrons",
        "place": "鳴門・瀬戸内海",
        "title": "渦潮の発生と海釜",
        "description": "速い潮と遅い潮の境界、潮流と海底地形の相互作用。",
        "note": "海釜だけで渦の有無は決まらない。",
        "width": 1120,
        "height": 710,
        "sourceRefs": [1,3,5],
        "sourceRelation": "関連資料"
      },
      {
        "id": "kurushima",
        "file": "editorial/kurushima-tide-navigation.svg",
        "slug": "kurushima-tides-and-navigation",
        "place": "来島海峡",
        "title": "潮向きで入れ替わる航路",
        "description": "北流時・南流時の順中逆西を比較する。",
        "note": "航法の説明図。航海用ではない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [3,4],
        "sourceRelation": "関連資料"
      },
      {
        "id": "akiami",
        "file": "editorial/akiami-tidal-depth.svg",
        "slug": "setouchi-shrimp-middle-layer",
        "place": "瀬戸内海・児島湾",
        "title": "アキアミと潮汐",
        "description": "上げ潮と下げ潮で幼生の水深が異なることから、移動の仕組みを考える。",
        "note": "鉛直分布は観測、岸向き移動・流出抑制は解釈。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [4,6],
        "sourceRelation": "出典"
      }
    ]
  },
  {
    "id": "industry",
    "name": "森林・農業・産業連関",
    "intro": "自然条件が仕事を育み、人の仕事が自然や土地利用を変える。",
    "items": [
{"id":"tidal-dc-energy","file":"editorial/tidal-dc-energy.svg","slug":"setouchi-tidal-ai-data-centers","place":"瀬戸内海","title":"潮流発電とデータセンターの年間電力量","description":"設備利用率30％で20基を仮定。","note":"年間電力量の試算。","width":1120,"height":688,"sourceRefs":[5,8],"sourceRelation":"関連資料"},
{"id":"ai-waits-for-tide","file":"editorial/ai-waits-for-tide.svg","slug":"setouchi-tidal-ai-data-centers","place":"瀬戸内海","title":"AIも潮を待つ","description":"潮流に合わせて計算処理の時刻を選ぶ構想。","note":"実測・実際の出力ではない。","width":1120,"height":688,"sourceRefs":[6],"sourceRelation":"関連資料"},
{"id":"tidal-dc-heat-cycle","file":"editorial/tidal-dc-heat-cycle.svg","slug":"setouchi-tidal-ai-data-centers","place":"瀬戸内海","title":"海を三度使う","description":"発電、冷却、排熱を結ぶ。","note":"地域産業の概念図。","width":1120,"height":688,"sourceRefs":[7,8],"sourceRelation":"関連資料"},

  {
    "id": "takahachi-silk-chain",
    "file": "editorial/takahachi-silk-chain.svg",
    "slug": "takahachi-wind-cave-silkworms",
    "place": "綾川町・高鉢山",
    "title": "蚕糸業の分業と風穴の役割",
    "description": "蚕種製造、低温貯蔵、養蚕、製糸、織物の連関。",
    "note": "概念図。",
    "width": 1120,
    "height": 688,
        "sourceRefs": [2,4,5,6],
        "sourceRelation": "関連資料"
  },
  {
    "id": "takahachi-three-harvests",
    "file": "editorial/takahachi-three-harvests.svg",
    "slug": "takahachi-wind-cave-silkworms",
    "place": "綾川町・高鉢山",
    "title": "風穴が養蚕の生産回数を変える",
    "description": "低温で蚕種の孵化を遅らせ、春・夏・秋に飼育する。",
    "note": "概念図。実際の操業暦ではない。",
    "width": 1120,
    "height": 688,
        "sourceRefs": [2,7],
        "sourceRelation": "関連資料"
  }
,
{
  "id": "rokko-ice-system",
  "file": "editorial/rokko-ice-system.svg",
  "slug": "rokko-natural-ice",
  "place": "神戸・六甲山",
  "title": "六甲山の天然製氷システム",
  "description": "冬の採氷、断熱貯蔵、夜間輸送、夏の販売を一つの仕組みとして見る。",
  "note": "概念図。地形・施設の配置は実測ではない。",
  "width": 1120,
  "height": 688,
        "sourceRefs": [1,2],
        "sourceRelation": "関連資料"
},
      {
        "id": "akitsu-saijo-rice-and-brewing",
        "file": "editorial/akitsu-saijo-rice-and-brewing.svg",
        "slug": "akitsu-saijo-soft-water-sake",
        "place": "安芸津・西条",
        "title": "米は海へ、酒造りの知恵は山へ",
        "description": "西条盆地から安芸津へ米が運ばれ、安芸津から西条へ杜氏と醸造技術が伝わった。",
        "note": "時代の異なる移動を示す概念図。経路・量は復元していない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,4],
        "sourceRelation": "出典"
      },
      {
        "id": "pine-forest",
        "file": "editorial/salt-pine-regeneration.svg",
        "slug": "salt-fuel-pine-forests",
        "place": "瀬戸内海沿岸",
        "title": "製塩業とアカマツ林",
        "description": "薪・松葉の利用と森林管理が、次のマツ林を育てる。",
        "note": "森林管理・更新の概念図。個別林分の復元ではない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2],
        "sourceRelation": "出典"
      },
      {
        "id": "salt-fuel",
        "file": "editorial/salt-fuel-landscape-area.svg",
        "slug": "salt-fields-fuel-supply-landscape",
        "place": "瀬戸内海沿岸",
        "title": "塩田を支える山林の広さ",
        "description": "県史の比率を用いて、塩田と燃料供給林の面積を比較する。",
        "note": "特定塩田の測量図ではない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1],
        "sourceRelation": "出典"
      },
      {
        "id": "rice-polishing",
        "file": "editorial/nada-fushimi-water-power.svg",
        "slug": "nada-fushimi-watermill-rice-polishing",
        "place": "灘・伏見",
        "title": "米を磨いた二つの水の力",
        "description": "六甲山の河川と琵琶湖疏水、水車精米を支えた条件の違い。",
        "note": "水路・水車の位置は概念図。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,3,4,5,6,7,8],
        "sourceRelation": "出典"
      },
      {
        "id": "kojima-textile",
        "file": "editorial/kojima-cotton-textile-transition.svg",
        "slug": "kojima-from-cotton-to-jeans",
        "place": "児島",
        "title": "干拓地の綿花と繊維産業",
        "description": "残留塩分に比較的強い綿花から、原料を替えて続く縫製産業へ。",
        "note": "地盤・施設は概略。単一企業の系譜ではない。",
        "width": 1120,
        "height": 710,
        "sourceRefs": [1,2,5,6,10,12,15],
        "sourceRelation": "出典"
      },
      {
        "id": "shodoshima-oil",
        "file": "editorial/shodoshima-somen-oil-industry.svg",
        "slug": "shodoshima-somen-to-sesame-oil",
        "place": "小豆島",
        "title": "素麺が育てたごま油産業",
        "description": "手延べ工程に必要な油の供給と需要、製油業の展開。",
        "note": "生産量・取引比率は示していない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,5,6,8,9,10,11],
        "sourceRelation": "出典"
      },
      {
        "id": "oyster-shell",
        "file": "editorial/oyster-shell-material-flow.svg",
        "slug": "oyster-shells-where-they-go",
        "place": "広島湾・日生",
        "title": "牡蠣殻の処理と利用先",
        "description": "海中堆積、陸上加工、肥料・飼料・海底利用への道筋。",
        "note": "数量は2025年4月の国会答弁。現在の在庫ではない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,3,4],
        "sourceRelation": "出典"
      }
    ]
  },
  {
    "id": "infrastructure",
    "name": "都市・交通・インフラ",
    "intro": "土地の使い方と、暮らしや産業を支える施設の仕組み。",
    "items": [
      {
        "id": "miyajima-visitor-tax-gateway",
        "file": "editorial/miyajima-visitor-tax-gateway.svg",
        "slug": "miyajima-visitor-tax",
        "place": "宮島",
        "title": "海という天然の徴税境界",
        "description": "来訪経路が多い観光都市と、フェリーで入島する宮島を比較する。",
        "note": "課税・徴収の概念図。実際の航路・地形は再現していない。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,3],
        "sourceRelation": "出典"
      },
      {
        "id": "naoshima-water",
        "file": "naoshima-two-water-sources.svg",
        "slug": "naoshima-water-across-sea",
        "place": "直島",
        "title": "海を渡る水と島の水",
        "description": "岡山県側から送られる水と、島内のダムを水源とする水。",
        "note": "送水管の実際の位置・長さは示していない。",
        "width": 980,
        "height": 670,
        "sourceRefs": [1,2,3],
        "sourceRelation": "関連資料"
      },
      {
        "id": "hinase-wastewater",
        "file": "editorial/hinase-islands-wastewater-systems.svg",
        "slug": "kojima-island-infrastructure-per-capita",
        "place": "大多府島・鴻島",
        "title": "人口が似た島の排水処理",
        "description": "集合処理と個別処理、集住する漁村と分散する別荘地。",
        "note": "住宅配置は概略。方式選定の経緯は未確認。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [1,2,4,5,6],
        "sourceRelation": "出典"
      },
      {
        "id": "onomichi-temple",
        "file": "editorial/onomichi-joshoji-section.svg",
        "slug": "onomichi-capital-to-culture-and-ships",
        "place": "尾道",
        "title": "山門と本堂の間を通る鉄道と国道",
        "description": "常称寺の大門・国道・山陽本線・本堂の位置関係。",
        "note": "距離・高低差・家屋配置は実測ではない。",
        "width": 1120,
        "height": 588,
        "sourceRefs": [4,5],
        "sourceRelation": "出典"
      },
      {
        "id": "mihara-castle",
        "file": "editorial/mihara-castle-railway-layers.svg",
        "slug": "mihara-castle-to-multimodal-city",
        "place": "三原",
        "title": "海城から鉄道の町へ",
        "description": "北の山と南の海に挟まれた土地に、城郭と交通施設が重なる。",
        "note": "城郭域・海岸線・線路の位置は概略。",
        "width": 1120,
        "height": 688,
        "sourceRefs": [2,3,4,5,6,8,9],
        "sourceRelation": "出典"
      }
    ]
  }
];
