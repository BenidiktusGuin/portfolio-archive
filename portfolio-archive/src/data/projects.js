export const PROJECTS = [
  {
    id: 1,
    channel: 'CH 01',
    title: 'Local Media',
    year: '2026',
    category: {
      en: 'Desktop App • Media Downloader',
      id: 'Aplikasi Desktop • Pengunduh Media',
    },
    image: `${import.meta.env.BASE_URL}projects/local-media.png`,
    description: {
      en: 'Local desktop app for downloading videos, audio, and images directly to your device without ads or third-party sites. Supports URL metadata checks before downloading, a minimalist interface, and portable output (.exe) for 64-bit Windows.',
      id: 'Aplikasi desktop lokal untuk mengunduh video, audio, dan gambar langsung ke perangkat tanpa iklan atau situs pihak ketiga. Mendukung pengecekan metadata dari URL sebelum mengunduh, antarmuka minimalis, dan output portabel (.exe) untuk Windows 64-bit.',
    },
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
    category: {
      en: 'Web App • Math & Formula Calculator',
      id: 'Aplikasi Web • Kalkulator Rumus Matematika',
    },
    image: `${import.meta.env.BASE_URL}projects/kalkusim.png`,
    description: {
      en: 'A lightweight alternative to Excel for calculating math formulas with multiple data sets at once. Equipped with a visual formula editor (MathLive), dynamic input tables, and local calculation history in the browser.',
      id: 'Alternatif ringan dari Excel untuk menghitung rumus matematika dengan banyak set data sekaligus. Dilengkapi editor rumus visual (MathLive), tabel input dinamis, dan riwayat perhitungan lokal di browser.',
    },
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
   *   category: {
   *     en: 'Web App • Category',
   *     id: 'Aplikasi Web • Kategori',
   *   },
   *   image: `${import.meta.env.BASE_URL}projects/nama-proyek.png`,
   *   description: {
   *     en: 'Short project description.',
   *     id: 'Deskripsi singkat proyek.',
   *   },
   *   stack: ['HTML', 'CSS', 'JavaScript'],
   *   links: {
   *     repo: 'https://github.com/username/repo',
   *     demo: 'https://demo.example.com',
   *   },
   * },
   */
];
