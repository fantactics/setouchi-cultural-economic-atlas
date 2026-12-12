// Shared configuration for regional ATLAS publications.
// Production URL roots remain explicit to preserve existing SETOUCHI links.
export const atlasSites = {
  setouchi: {
    id: 'setouchi',
    name: 'SETOUCHI ATLAS',
    tagline: 'LANDSCAPE = (NATURE × CULTURE)^∞',
    description: '瀬戸内の風景を入口に、自然科学・歴史・産業・文化・技術を横断して世界の仕組みを読み解く知的メディア。',
    basePath: '/setouchi-cultural-economic-atlas/',
    theme: 'sea',
    navigation: [
      { label: 'トップ', path: '' },
      { label: '地名から', path: 'places/' },
      { label: '自然条件から', path: 'book/nature/' },
      { label: '文化・風習から', path: 'book/culture/' },
      { label: '図解', path: 'diagrams/' },
      { label: '一覧', path: 'book/' }
    ],
    footer: [
      { label: 'このサイトについて', path: 'about/' },
      { label: '編集主幹へのご連絡', path: 'contact/' },
      { label: 'アクセス解析について', path: 'about/#analytics-privacy' },
      { label: 'RSS購読', path: 'rss.xml' },
      { label: '図解で読み解く瀬戸内', path: 'diagrams/' },
      { label: '調査と研究ノート', path: 'chapters/' },
      { label: '地域アトラスをつくる', path: 'projects/' }
    ]
  },
  kii: {
    id: 'kii',
    name: 'KII ATLAS',
    tagline: 'LANDSCAPE = (NATURE × CULTURE)^∞',
    description: '山、川、森、海。紀伊半島の風景から自然と文化のつながりをたどるエッセイ。',
    // Internal shared-build path; the standalone KII bundle rewrites this to its own domain.
    basePath: '/setouchi-cultural-economic-atlas/kii/',
    theme: 'forest',
    indexable: true, // Canonical production domain: kii-atlas.pia2.org.
    navigation: [
      { label: 'トップ', path: '' },
      { label: '一覧', path: 'book/' },
      { label: '地名から', path: 'regions/' },
      { label: '自然条件から', path: 'nature/' },
      { label: '文化・営みから', path: 'culture/' },
      { label: '図解', path: 'diagrams/' }
    ],
    footer: [
      { label: 'トップ', path: '' },
      { label: 'エッセイ一覧', path: 'book/' },
      { label: '地名から', path: 'regions/' },
      { label: '自然条件から', path: 'nature/' },
      { label: '文化・営みから', path: 'culture/' },
      { label: '図解で読み解く紀伊半島', path: 'diagrams/' },
      { label: 'このサイトについて', path: 'about/' },
      { label: 'アクセス解析について', path: 'about/#analytics-privacy' },
      { label: 'RSS購読', path: 'rss.xml' }
    ]
  }
};
export function atlasHref(site, path = '') {
  return path.startsWith('#') ? site.basePath + path : site.basePath + path;
}
