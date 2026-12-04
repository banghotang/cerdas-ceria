import heroBelajarCeria from '../assets/images/hero_belajar_ceria_1796375987482.jpg';
import storyKancilKurakura from '../assets/images/story_kancil_kurakura_1796375987995.jpg';
import storyKebunSekolah from '../assets/images/story_kebun_sekolah_1796375988114.jpg';
import storyPasarPagi from '../assets/images/story_pasar_pagi_1796375988617.jpg';

export const APP_MEDIA = {
  heroClassroom: heroBelajarCeria,
  stories: {
    kancil: storyKancilKurakura,
    kebun: storyKebunSekolah,
    pasar: storyPasarPagi,
  },
} as const;
