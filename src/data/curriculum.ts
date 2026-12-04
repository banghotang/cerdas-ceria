import { ModuleMeta, GradeLevel, SubjectArea } from '../types/learning';
import { APP_MEDIA } from './media';

export const CURRICULUM_MODULES: ModuleMeta[] = [
  // Kelas 1 — Berhitung
  {
    id: 'math-1-count',
    title: 'Mengenal & Menghitung Benda',
    grade: 1,
    subject: 'berhitung',
    description: 'Ketuk benda satu per satu sambil mendengar urutan angka 1 sampai 20.',
    targetSkill: 'Bilangan Cacah 1–20',
    estimatedMinutes: 5,
  },
  {
    id: 'math-1-addsub',
    title: 'Penjumlahan & Pengurangan',
    grade: 1,
    subject: 'berhitung',
    description: 'Belajar tambah dan kurang dengan balok warna serta garis bilangan interaktif.',
    targetSkill: 'Operasi Dasar 1–20',
    estimatedMinutes: 7,
  },
  // Kelas 1 — Membaca
  {
    id: 'read-1-letters',
    title: 'Papan Huruf A sampai Z',
    grade: 1,
    subject: 'membaca',
    description: 'Kenali huruf vokal dan konsonan lengkap dengan suara pelafalan dan contoh kata.',
    targetSkill: 'Pengenalan Alfabet',
    estimatedMinutes: 5,
  },
  {
    id: 'read-1-syllables',
    title: 'Merangkai Suku Kata',
    grade: 1,
    subject: 'membaca',
    description: 'Gabungkan konsonan dan vokal menjadi suku kata ba-bi-bu-be-bo dan kata utuh.',
    targetSkill: 'Suku Kata Terbuka',
    estimatedMinutes: 6,
  },

  // Kelas 2 — Berhitung
  {
    id: 'math-2-place',
    title: 'Nilai Tempat Bilangan',
    grade: 2,
    subject: 'berhitung',
    description: 'Susun balok Ratusan, Puluhan, dan Satuan untuk memahami bilangan hingga 999.',
    targetSkill: 'Ratusan, Puluhan, Satuan',
    estimatedMinutes: 7,
  },
  {
    id: 'math-2-mult',
    title: 'Penjumlahan Berulang & Perkalian',
    grade: 2,
    subject: 'berhitung',
    description: 'Pahami konsep perkalian 1 sampai 5 lewat kelompok benda dalam keranjang.',
    targetSkill: 'Konsep Perkalian Awal',
    estimatedMinutes: 8,
  },
  // Kelas 2 — Membaca
  {
    id: 'read-2-sentences',
    title: 'Membaca & Menyusun Kalimat',
    grade: 2,
    subject: 'membaca',
    description: 'Dengarkan bacaan kalimat dengan sorotan kata demi kata dan susun kalimat acak.',
    targetSkill: 'Kelancaran Kalimat SPO',
    estimatedMinutes: 6,
  },
  {
    id: 'read-2-digraphs',
    title: 'Ejaan Gabungan ng, ny, sy',
    grade: 2,
    subject: 'membaca',
    description: 'Latih pelafalan dan ejaan kata yang memiliki bunyi gabungan seperti bunga dan nyanyi.',
    targetSkill: 'Bunyi Konsonan Gabungan',
    estimatedMinutes: 6,
  },

  // Kelas 3 — Berhitung
  {
    id: 'math-3-div',
    title: 'Perkalian & Pembagian Adil',
    grade: 3,
    subject: 'berhitung',
    description: 'Visualisasi matriks perkalian dan pembagian rata ke dalam kotak-kotak sama banyak.',
    targetSkill: 'Perkalian & Pembagian 1–10',
    estimatedMinutes: 8,
  },
  {
    id: 'math-3-fraction',
    title: 'Mengenal Pecahan Sederhana',
    grade: 3,
    subject: 'berhitung',
    description: 'Warnai potongan kue lingkaran untuk memahami setengah, sepertiga, hingga seperlima.',
    targetSkill: 'Pecahan Bagian dari Utuh',
    estimatedMinutes: 7,
  },
  // Kelas 3 — Membaca
  {
    id: 'read-3-stories',
    title: 'Cerita Pendek & Pemahaman',
    grade: 3,
    subject: 'membaca',
    description: 'Baca cerita bergambar khas Indonesia dan jawab pertanyaan pemahaman bacaan.',
    targetSkill: 'Pemahaman Teks Narasi',
    estimatedMinutes: 8,
  },
  {
    id: 'read-3-vocab',
    title: 'Kosakata, Sinonim & Antonim',
    grade: 3,
    subject: 'membaca',
    description: 'Perkaya kosakata dengan mencocokkan persamaan kata dan lawan kata yang tepat.',
    targetSkill: 'Perbendaharaan Kata',
    estimatedMinutes: 6,
  },
];

export const GRADE_LABELS: Record<GradeLevel, { label: string; subtitle: string }> = {
  1: { label: 'Kelas 1 SD', subtitle: 'Dasar angka 1–20, huruf A–Z & suku kata' },
  2: { label: 'Kelas 2 SD', subtitle: 'Nilai tempat ratusan, kalimat & bunyi ng/ny' },
  3: { label: 'Kelas 3 SD', subtitle: 'Perkalian, pecahan, cerita & kosakata' },
};

export const SUBJECT_LABELS: Record<SubjectArea, string> = {
  berhitung: 'Berhitung',
  membaca: 'Membaca',
};

export interface AlphabetItem {
  letter: string;
  isVowel: boolean;
  word: string;
  syllables: string;
  sentence: string;
}

export const ALPHABET_DATA: AlphabetItem[] = [
  { letter: 'A', isVowel: true, word: 'Apel', syllables: 'a - pel', sentence: 'Ani makan apel merah.' },
  { letter: 'B', isVowel: false, word: 'Buku', syllables: 'bu - ku', sentence: 'Budi membaca buku baru.' },
  { letter: 'C', isVowel: false, word: 'Cicak', syllables: 'ci - cak', sentence: 'Cicak merayap di dinding.' },
  { letter: 'D', isVowel: false, word: 'Dadu', syllables: 'da - du', sentence: 'Dadu berbentuk kubus.' },
  { letter: 'E', isVowel: true, word: 'Elang', syllables: 'e - lang', sentence: 'Elang terbang tinggi di langit.' },
  { letter: 'F', isVowel: false, word: 'Foto', syllables: 'fo - to', sentence: 'Foto keluarga di ruang tamu.' },
  { letter: 'G', isVowel: false, word: 'Gajah', syllables: 'ga - jah', sentence: 'Gajah memiliki belalai panjang.' },
  { letter: 'H', isVowel: false, word: 'Hujan', syllables: 'hu - jan', sentence: 'Hujan turun menyiram tanaman.' },
  { letter: 'I', isVowel: true, word: 'Ikan', syllables: 'i - kan', sentence: 'Ikan berenang di kolam jernih.' },
  { letter: 'J', isVowel: false, word: 'Jeruk', syllables: 'je - ruk', sentence: 'Jeruk manis kaya vitamin C.' },
  { letter: 'K', isVowel: false, word: 'Kucing', syllables: 'ku - cing', sentence: 'Kucing tidur di atas bantal.' },
  { letter: 'L', isVowel: false, word: 'Lampu', syllables: 'lam - pu', sentence: 'Lampu belajar menerangi meja.' },
  { letter: 'M', isVowel: false, word: 'Mata', syllables: 'ma - ta', sentence: 'Mata digunakan untuk melihat.' },
  { letter: 'N', isVowel: false, word: 'Nanas', syllables: 'na - nas', sentence: 'Nanas rasanya manis dan segar.' },
  { letter: 'O', isVowel: true, word: 'Obat', syllables: 'o - bat', sentence: 'Minum obat sesuai anjuran dokter.' },
  { letter: 'P', isVowel: false, word: 'Padi', syllables: 'pa - di', sentence: 'Padi menguning di sawah luas.' },
  { letter: 'Q', isVowel: false, word: 'Quran', syllables: 'qu - ran', sentence: 'Huruf Q sering dipakai pada kata serapan.' },
  { letter: 'R', isVowel: false, word: 'Roda', syllables: 'ro - da', sentence: 'Sepeda memiliki dua roda.' },
  { letter: 'S', isVowel: false, word: 'Susu', syllables: 'su - su', sentence: 'Sari minum susu setiap pagi.' },
  { letter: 'T', isVowel: false, word: 'Topi', syllables: 'to - pi', sentence: 'Topi melindungi kepala dari panas.' },
  { letter: 'U', isVowel: true, word: 'Ular', syllables: 'u - lar', sentence: 'Ular bergerak dengan melata.' },
  { letter: 'V', isVowel: false, word: 'Vas', syllables: 'vas', sentence: 'Vas bunga diletakkan di meja.' },
  { letter: 'W', isVowel: false, word: 'Wortel', syllables: 'wor - tel', sentence: 'Kelinci suka makan wortel.' },
  { letter: 'X', isVowel: false, word: 'Xilofon', syllables: 'xi - lo - fon', sentence: 'Xilofon dimainkan dengan dipukul.' },
  { letter: 'Y', isVowel: false, word: 'Yoyo', syllables: 'yo - yo', sentence: 'Yoyo berputar naik dan turun.' },
  { letter: 'Z', isVowel: false, word: 'Zebra', syllables: 'ze - bra', sentence: 'Zebra memiliki garis hitam dan putih.' },
];

export interface SyllableWord {
  word: string;
  part1: string;
  part2: string;
  meaning: string;
}

export const SYLLABLE_WORDS: SyllableWord[] = [
  { word: 'bola', part1: 'bo', part2: 'la', meaning: 'Benda bulat untuk bermain sepak bola.' },
  { word: 'buku', part1: 'bu', part2: 'ku', meaning: 'Kumpulan kertas berisi bacaan atau tulisan.' },
  { word: 'mata', part1: 'ma', part2: 'ta', meaning: 'Pancaindra untuk melihat.' },
  { word: 'kaki', part1: 'ka', part2: 'ki', meaning: 'Anggota tubuh untuk berjalan.' },
  { word: 'susu', part1: 'su', part2: 'su', meaning: 'Minuman sehat berwarna putih.' },
  { word: 'topi', part1: 'to', part2: 'pi', meaning: 'Penutup kepala saat panas terik.' },
  { word: 'dadu', part1: 'da', part2: 'du', meaning: 'Kubus kecil bertitik untuk bermain.' },
  { word: 'kuda', part1: 'ku', part2: 'da', meaning: 'Hewan berkaki empat yang berlari cepat.' },
  { word: 'sapu', part1: 'sa', part2: 'pu', meaning: 'Alat untuk membersihkan lantai.' },
  { word: 'baju', part1: 'ba', part2: 'ju', meaning: 'Pakaian yang kita kenakan setiap hari.' },
  { word: 'meja', part1: 'me', part2: 'ja', meaning: 'Perabot tempat meletakkan buku.' },
  { word: 'roti', part1: 'ro', part2: 'ti', meaning: 'Makanan lezat dari tepung terigu.' },
];

export interface SentenceLesson {
  id: string;
  words: string[];
  meaning: string;
}

export const SENTENCE_LESSONS: SentenceLesson[] = [
  { id: 's1', words: ['Ibu', 'memasak', 'nasi', 'goreng'], meaning: 'Kalimat aktif tentang kegiatan di dapur.' },
  { id: 's2', words: ['Budi', 'membaca', 'buku', 'cerita'], meaning: 'Kalimat tentang kebiasaan gemar membaca.' },
  { id: 's3', words: ['Kucing', 'putih', 'minum', 'susu'], meaning: 'Kalimat sederhana dengan kata sifat warna.' },
  { id: 's4', words: ['Adik', 'menyiram', 'bunga', 'mawar'], meaning: 'Kalimat tentang merawat tanaman di halaman.' },
  { id: 's5', words: ['Ayah', 'pergi', 'ke', 'pasar'], meaning: 'Kalimat dengan keterangan tempat.' },
  { id: 's6', words: ['Burung', 'kecil', 'terbang', 'tinggi'], meaning: 'Kalimat yang menggambarkan gerak hewan.' },
  { id: 's7', words: ['Siti', 'menulis', 'di', 'papan'], meaning: 'Kalimat kegiatan belajar di kelas.' },
  { id: 's8', words: ['Kami', 'bermain', 'bola', 'bersama'], meaning: 'Kalimat tentang kebersamaan dengan teman.' },
];

export interface DigraphItem {
  word: string;
  digraph: 'ng' | 'ny' | 'sy' | 'kh';
  syllables: string[];
  clue: string;
}

export const DIGRAPH_ITEMS: DigraphItem[] = [
  { word: 'bunga', digraph: 'ng', syllables: ['bu', 'nga'], clue: 'Bagian tanaman yang indah dan harum.' },
  { word: 'kucing', digraph: 'ng', syllables: ['ku', 'cing'], clue: 'Hewan peliharaan yang mengeong.' },
  { word: 'pelangi', digraph: 'ng', syllables: ['pe', 'la', 'ngi'], clue: 'Lengkungan warna-warni setelah hujan.' },
  { word: 'nyanyi', digraph: 'ny', syllables: ['nya', 'nyi'], clue: 'Melantunkan lagu dengan suara merdu.' },
  { word: 'senyum', digraph: 'ny', syllables: ['se', 'nyum'], clue: 'Ekspresi wajah saat merasa gembira.' },
  { word: 'penyu', digraph: 'ny', syllables: ['pe', 'nyu'], clue: 'Kura-kura laut yang berenang lincah.' },
  { word: 'syukur', digraph: 'sy', syllables: ['syu', 'kur'], clue: 'Rasa berterima kasih atas kebaikan.' },
  { word: 'syarat', digraph: 'sy', syllables: ['sya', 'rat'], clue: 'Ketentuan yang harus dipenuhi.' },
  { word: 'khas', digraph: 'kh', syllables: ['khas'], clue: 'Ciri unik yang dimiliki suatu daerah.' },
  { word: 'akhir', digraph: 'kh', syllables: ['a', 'khir'], clue: 'Bagian penghujung dari suatu cerita.' },
];

export interface StoryQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface StoryLesson {
  id: string;
  title: string;
  image: string;
  paragraphs: string[];
  moral: string;
  questions: StoryQuestion[];
}

export const STORY_LESSONS: StoryLesson[] = [
  {
    id: 'kancil-kurakura',
    title: 'Kancil dan Kura-kura di Tepi Sungai',
    image: APP_MEDIA.stories.kancil,
    paragraphs: [
      'Di pagi yang cerah, Kancil berjalan santai di tepi sungai hutan yang jernih.',
      'Ia bertemu Kura-kura yang sedang mencari daun pakis segar di antara bebatuan.',
      'Kancil yang gesit membantu Kura-kura mengambil pucuk daun yang tumbuh agak tinggi.',
      'Kura-kura tersenyum senang dan mengajak Kancil minum air sungai yang sejuk bersama.',
    ],
    moral: 'Saling membantu teman membuat suasana bermain dan belajar menjadi lebih menyenangkan.',
    questions: [
      {
        question: 'Di mana Kancil dan Kura-kura bertemu?',
        options: ['Di tepi sungai hutan', 'Di padang pasir', 'Di puncak gunung'],
        correctIndex: 0,
      },
      {
        question: 'Apa yang sedang dicari oleh Kura-kura?',
        options: ['Buah mangga manis', 'Daun pakis segar', 'Ikan kecil'],
        correctIndex: 1,
      },
      {
        question: 'Bagaimana sikap Kancil kepada Kura-kura?',
        options: ['Sombong dan acuh', 'Suka menolong teman', 'Meninggalkannya pergi'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'kebun-sekolah',
    title: 'Merawat Kebun Bunga Matahari',
    image: APP_MEDIA.stories.kebun,
    paragraphs: [
      'Setiap hari Jumat pagi, siswa kelas tiga bergotong royong merawat kebun sekolah.',
      'Rani menyiram deretan bunga matahari yang mulai mekar menghadap sinar matahari.',
      'Sementara itu, Bagas merawat pohon tomat merah dan mencabut rumput liar di dekatnya.',
      'Kebun sekolah pun tampak rapi, hijau, dan membuat halaman kelas terasa sejuk.',
    ],
    moral: 'Kebersihan dan keindahan sekolah adalah tanggung jawab bersama seluruh siswa.',
    questions: [
      {
        question: 'Kapan siswa kelas tiga merawat kebun sekolah?',
        options: ['Setiap Minggu sore', 'Setiap Jumat pagi', 'Setiap Senin siang'],
        correctIndex: 1,
      },
      {
        question: 'Tanaman apa yang dirawat oleh Bagas?',
        options: ['Pohon tomat merah', 'Pohon kelapa', 'Bunga melati'],
        correctIndex: 0,
      },
      {
        question: 'Apa hasil dari kegiatan gotong royong mereka?',
        options: ['Kebun menjadi berantakan', 'Kebun tampak rapi dan sejuk', 'Tanaman menjadi layu'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'pasar-pagi',
    title: 'Belanja Buah di Pasar Pagi',
    image: APP_MEDIA.stories.pasar,
    paragraphs: [
      'Hari Minggu pagi, Lani menemani Ibu berbelanja buah segar di pasar dekat rumah.',
      'Di warung Bu Sari, tersusun rapi pisang kuning manis, apel merah, dan jeruk segar.',
      'Lani membantu Ibu memilih dua sisir pisang dan satu kilogram apel yang kulitnya mulus.',
      'Sebelum pulang, Lani mengucapkan terima kasih kepada Bu Sari dengan sopan.',
    ],
    moral: 'Membantu orang tua dan berbicara sopan kepada siapa saja adalah perilaku terpuji.',
    questions: [
      {
        question: 'Dengan siapa Lani pergi ke pasar pagi?',
        options: ['Bersama Kakak', 'Bersama Ibu', 'Sendirian'],
        correctIndex: 1,
      },
      {
        question: 'Buah apa saja yang dipilih Lani dan Ibu?',
        options: ['Pisang dan apel', 'Semangka dan durian', 'Salak dan rambutan'],
        correctIndex: 0,
      },
      {
        question: 'Bagaimana sikap Lani kepada Bu Sari sebelum pulang?',
        options: ['Langsung berlari keluar', 'Mengucapkan terima kasih dengan sopan', 'Lupa membayar belanjaan'],
        correctIndex: 1,
      },
    ],
  },
];

export interface VocabQuestion {
  word: string;
  mode: 'sinonim' | 'antonim';
  meaning: string;
  options: string[];
  correctIndex: number;
}

export const VOCAB_QUESTIONS: VocabQuestion[] = [
  { word: 'gembira', mode: 'sinonim', meaning: 'Perasaan senang di dalam hati.', options: ['senang', 'sedih', 'marah'], correctIndex: 0 },
  { word: 'pandai', mode: 'sinonim', meaning: 'Cepat mengerti dan pintar belajar.', options: ['malas', 'cerdas', 'lambat'], correctIndex: 1 },
  { word: 'bersih', mode: 'antonim', meaning: 'Bebas dari kotoran atau debu.', options: ['rapi', 'kotor', 'segar'], correctIndex: 1 },
  { word: 'tinggi', mode: 'antonim', meaning: 'Jaraknya jauh ke atas.', options: ['rendah', 'panjang', 'luas'], correctIndex: 0 },
  { word: 'hemat', mode: 'sinonim', meaning: 'Menggunakan sesuatu secara cermat dan tidak boros.', options: ['boros', 'cermat', 'ceroboh'], correctIndex: 1 },
  { word: 'ramai', mode: 'antonim', meaning: 'Banyak orang dan riuh suaranya.', options: ['sepi', 'bising', 'padat'], correctIndex: 0 },
  { word: 'berani', mode: 'sinonim', meaning: 'Tidak merasa takut menghadapi tantangan.', options: ['gentar', 'tangguh', 'ragu'], correctIndex: 1 },
  { word: 'gelap', mode: 'antonim', meaning: 'Tidak ada cahaya sama sekali.', options: ['suram', 'terang', 'pekat'], correctIndex: 1 },
];
