// İçeriği buradan düzenle. TODO: ile işaretli yerleri Yunus doğrulayacak.
export const profile = {
  name: 'Yunus Korkmaz',
  location: 'Ankara',
  company: 'OBSS',
  github: 'https://github.com/yunuskorkmaz',
  x: 'https://twitter.com/yunuskorkmaz',
  email: '', // TODO: e-posta
  linkedin: 'https://www.linkedin.com/in/yunus-korkmaz/',
}

export const layers = [
  {
    id: 'ui',
    title: 'Arayüz',
    blurb: 'Kullanıcının dokunduğu yer. Buradan başladım, hâlâ en rahat olduğum katman.',
    items: ['React', 'TypeScript', 'Tasarım sistemleri', 'Web performansı', 'Erişilebilirlik'],
  },
  {
    id: 'service',
    title: 'Servis',
    blurb: 'Arayüzün arkasındaki mantık: API\'ler, veri akışı ve entegrasyonlar.',
    items: ['Node.js', 'API tasarımı', 'Veri modelleme', 'Entegrasyonlar'], // TODO: kullandığın diller/çatılar
  },
  {
    id: 'infra',
    title: 'Altyapı',
    blurb: 'Kodun çalıştığı yer: konteynerler, CI/CD ve kendi barındırdığım servisler.',
    items: ['Linux', 'Docker', 'CI/CD', 'Home server'],
  },
  {
    id: 'hw',
    title: 'Donanım',
    blurb: 'Yazılımın fiziksel dünyaya değdiği yer: akıllı ev ve gömülü denemeler.',
    items: ['Home Assistant', 'ESP', 'IoT'],
  },
]

export const projects = [
  { name: 'baton', year: '2026', kind: 'Araç', desc: 'Yapay zekâ kodlama ekipleri için hafif bir orkestra şefi: Claude Code, Antigravity ve OpenCode ajanlarını yönetir.', stack: ['AI ajanları', 'CLI'], url: 'https://github.com/yunuskorkmaz/baton' },
  { name: '3dsplit', year: '2026', kind: 'Web aracı', desc: 'Boyanmış bölgeleri ayrı basılabilir parçalara bölen, tamamen tarayıcıda çalışan 3D baskı aracı.', stack: ['Tarayıcı', '3D'], url: 'https://yunuskorkmaz.github.io/3dsplit/' },
  { name: 'herdr-layout', year: '2026', kind: 'Yapılandırma', desc: 'Herdr masaüstü uygulamasının layout, tema ve kısayol ayarları; yedek ve taşınabilir kurulum.', stack: ['Dotfiles'], url: 'https://github.com/yunuskorkmaz/herdr-layout' },
  { name: 'racing-bars-chart', year: '2022', kind: 'Açık kaynak', desc: 'React için bar chart race bileşeni.', stack: ['React', 'JavaScript'], url: 'https://github.com/yunuskorkmaz/racing-bars-chart' },
  { name: 'word-game', year: '2021', kind: 'Oyun', desc: 'TypeScript ile yazılmış kelime oyunu.', stack: ['TypeScript'], url: 'https://github.com/yunuskorkmaz/word-game' },
  { name: 'flappy-bird-react', year: '2021', kind: 'Oyun', desc: 'React ile Flappy Bird denemesi.', stack: ['React'], url: 'https://github.com/yunuskorkmaz/flappy-bird-react' },
]
