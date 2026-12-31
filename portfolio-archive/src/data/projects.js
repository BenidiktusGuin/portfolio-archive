export const PROJECTS = [
  {
    id: 1,
    channel: 'CH 01',
    title: 'Local Media',
    year: '2026',
    category: 'Desktop App • Media Downloader',
    image: '/projects/local-media.png',
    description:
      'Aplikasi desktop lokal untuk mengunduh video, audio, dan gambar langsung ke perangkat tanpa iklan atau situs pihak ketiga. Mendukung pengecekan metadata dari URL sebelum mengunduh, antarmuka minimalis, dan output portabel (.exe) untuk Windows 64-bit.',
    stack: ['React', 'Tailwind CSS', 'Express', 'Electron', 'yt-dlp', 'ffmpeg'],
    links: {
      repo: 'https://github.com/BenidiktusGuin/Local.Media.git',
      demo: '',
    },
  },
  {
    id: 2,
    channel: 'CH 02',
    title: 'KalkuSim',
    year: '2026',
    category: 'Web App • Math & Formula Calculator',
    image: '/projects/kalkusim.png',
    description:
      'Alternatif ringan dari Excel untuk menghitung rumus matematika dengan banyak set data sekaligus. Dilengkapi editor rumus visual (MathLive), tabel input dinamis, dan riwayat perhitungan lokal di browser.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'mathjs', 'mathlive', 'Vitest'],
    links: {
      demo: 'https://kalku-sim.vercel.app/',
      repo: 'https://github.com/BenidiktusGuin/KalkuSim.git',
    },
  },
  /*
   * Template untuk proyek berikutnya:
   * {
   *   id: 3,
   *   channel: 'CH 03',
   *   title: 'Nama Proyek',
   *   year: '2026',
   *   category: 'Web App • Kategori',
   *   image: '/projects/nama-proyek.png',
   *   description: 'Deskripsi singkat proyek.',
   *   stack: ['HTML', 'CSS', 'JavaScript'],
   *   links: {
   *     repo: 'https://github.com/username/repo',
   *     demo: 'https://demo.example.com',
   *   },
   * },
   */
];
