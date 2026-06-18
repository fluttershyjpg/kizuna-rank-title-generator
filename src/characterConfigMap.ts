import { Character } from './types';
import { CharacterConfig } from './CharacterConfig';

const characterConfigMap = new Map<Character, CharacterConfig>([
  // Leo/need
  [
    Character.ICHIKA,
    new CharacterConfig('Ichika', '#33aaee', 'chr_sd_01_01.png'),
  ],
  [Character.SAKI, new CharacterConfig('Saki', '#ffdd44', 'chr_sd_02_01.png')],
  [
    Character.HONAMI,
    new CharacterConfig('Honami', '#ee6666', 'chr_sd_03_01.png'),
  ],
  [
    Character.SHIHO,
    new CharacterConfig('Shiho', '#bbdd22', 'chr_sd_04_01.png'),
  ],
  // MORE MORE JUMP!
  [
    Character.MINORI,
    new CharacterConfig('Minori', '#ffccaa', 'chr_sd_05_01.png'),
  ],
  [
    Character.HARUKA,
    new CharacterConfig('Haruka', '#99ccff', 'chr_sd_06_01.png'),
  ],
  [Character.AIRI, new CharacterConfig('Airi', '#ffaacc', 'chr_sd_07_01.png')],
  [
    Character.SHIZUKU,
    new CharacterConfig('Shizuku', '#99eedd', 'chr_sd_08_01.png'),
  ],
  // Vivid BAD SQUAD
  [
    Character.KOHANE,
    new CharacterConfig('Kohane', '#ff6699', 'chr_sd_09_01.png'),
  ],
  [Character.AN, new CharacterConfig('An', '#00bbdd', 'chr_sd_10_01.png')],
  [
    Character.AKITO,
    new CharacterConfig('Akito', '#ff7722', 'chr_sd_11_01.png'),
  ],
  [Character.TOYA, new CharacterConfig('Toya', '#0077dd', 'chr_sd_12_01.png')],
  // Wonderlands×Showtime
  [
    Character.TSUKASA,
    new CharacterConfig('Tsukasa', '#ffbb00', 'chr_sd_13_01.png'),
  ],
  [Character.EMU, new CharacterConfig('Emu', '#ff66bb', 'chr_sd_14_01.png')],
  [Character.NENE, new CharacterConfig('Nene', '#33dd99', 'chr_sd_15_01.png')],
  [Character.RUI, new CharacterConfig('Rui', '#bb88ee', 'chr_sd_16_01.png')],
  // 25-ji, Nightcord de.
  [
    Character.KANADE,
    new CharacterConfig('Kanade', '#bb6688', 'chr_sd_17_01.png'),
  ],
  [
    Character.MAFUYU,
    new CharacterConfig('Mafuyu', '#8888cc', 'chr_sd_18_01.png'),
  ],
  [Character.ENA, new CharacterConfig('Ena', '#ccaa88', 'chr_sd_19_01.png')],
  [
    Character.MIZUKI,
    new CharacterConfig('Mizuki', '#ddaacc', 'chr_sd_20_01.png'),
  ],
  // // VIRTUAL SINGER / Miku
  [
    Character.MIKU_VS,
    new CharacterConfig('Miku', '#33ccbb', 'chr_sd_21_01.png'),
  ],
  [
    Character.MIKU_LN,
    new CharacterConfig('Miku (Leo/need)', '#33ccbb', 'chr_sd_27_01.png'),
  ],
  [
    Character.MIKU_MMJ,
    new CharacterConfig(
      'Miku (MORE MORE JUMP!)',
      '#33ccbb',
      'chr_sd_28_01.png'
    ),
  ],
  [
    Character.MIKU_VBS,
    new CharacterConfig(
      'Miku (Vivid BAD SQUAD)',
      '#33ccbb',
      'chr_sd_29_01.png'
    ),
  ],
  [
    Character.MIKU_WXS,
    new CharacterConfig(
      'Miku (Wonderlands×Showtime)',
      '#33ccbb',
      'chr_sd_30_01.png'
    ),
  ],
  [
    Character.MIKU_N25,
    new CharacterConfig(
      'Miku (25-ji, Nightcord de.)',
      '#33ccbb',
      'chr_sd_31_01.png'
    ),
  ],
  // VIRTUAL SINGER / Rin
  [Character.RIN_VS, new CharacterConfig('Rin', '#ffcc11', 'chr_sd_22_01.png')],
  [
    Character.RIN_LN,
    new CharacterConfig('Rin (Leo/need)', '#ffcc11', 'chr_sd_32_01.png'),
  ],
  [
    Character.RIN_MMJ,
    new CharacterConfig('Rin (MORE MORE JUMP!)', '#ffcc11', 'chr_sd_33_01.png'),
  ],
  [
    Character.RIN_VBS,
    new CharacterConfig('Rin (Vivid BAD SQUAD)', '#ffcc11', 'chr_sd_34_01.png'),
  ],
  [
    Character.RIN_WXS,
    new CharacterConfig(
      'Rin (Wonderlands×Showtime)',
      '#ffcc11',
      'chr_sd_35_01.png'
    ),
  ],
  [
    Character.RIN_N25,
    new CharacterConfig(
      'Rin (25-ji, Nightcord de.)',
      '#ffcc11',
      'chr_sd_36_01.png'
    ),
  ],
  // VIRTUAL SINGER / Len
  [Character.LEN_VS, new CharacterConfig('Len', '#ffee11', 'chr_sd_23_01.png')],
  [
    Character.LEN_LN,
    new CharacterConfig('Len (Leo/need)', '#ffee11', 'chr_sd_37_01.png'),
  ],
  [
    Character.LEN_MMJ,
    new CharacterConfig('Len (MORE MORE JUMP!)', '#ffee11', 'chr_sd_38_01.png'),
  ],
  [
    Character.LEN_VBS,
    new CharacterConfig('Len (Vivid BAD SQUAD)', '#ffee11', 'chr_sd_39_01.png'),
  ],
  [
    Character.LEN_WXS,
    new CharacterConfig(
      'Len (Wonderlands×Showtime)',
      '#ffee11',
      'chr_sd_40_01.png'
    ),
  ],
  [
    Character.LEN_N25,
    new CharacterConfig(
      'Len (25-ji, Nightcord de.)',
      '#ffee11',
      'chr_sd_41_01.png'
    ),
  ],
  // VIRTUAL SINGER / Luka
  [
    Character.LUKA_VS,
    new CharacterConfig('Luka', '#ffbbcc', 'chr_sd_24_01.png'),
  ],
  [
    Character.LUKA_LN,
    new CharacterConfig('Luka (Leo/need)', '#ffbbcc', 'chr_sd_42_01.png'),
  ],
  [
    Character.LUKA_MMJ,
    new CharacterConfig(
      'Luka (MORE MORE JUMP!)',
      '#ffbbcc',
      'chr_sd_43_01.png'
    ),
  ],
  [
    Character.LUKA_VBS,
    new CharacterConfig(
      'Luka (Vivid BAD SQUAD)',
      '#ffbbcc',
      'chr_sd_44_01.png'
    ),
  ],
  [
    Character.LUKA_WXS,
    new CharacterConfig(
      'Luka (Wonderlands×Showtime)',
      '#ffbbcc',
      'chr_sd_45_01.png'
    ),
  ],
  [
    Character.LUKA_N25,
    new CharacterConfig(
      'Luka (25-ji, Nightcord de.)',
      '#ffbbcc',
      'chr_sd_46_01.png'
    ),
  ],
  // VIRTUAL SINGER / MEIKO
  [
    Character.MEIKO_VS,
    new CharacterConfig('MEIKO', '#dd4444', 'chr_sd_25_01.png'),
  ],
  [
    Character.MEIKO_LN,
    new CharacterConfig('MEIKO (Leo/need)', '#dd4444', 'chr_sd_47_01.png'),
  ],
  [
    Character.MEIKO_MMJ,
    new CharacterConfig(
      'MEIKO (MORE MORE JUMP!)',
      '#dd4444',
      'chr_sd_48_01.png'
    ),
  ],
  [
    Character.MEIKO_VBS,
    new CharacterConfig(
      'MEIKO (Vivid BAD SQUAD)',
      '#dd4444',
      'chr_sd_49_01.png'
    ),
  ],
  [
    Character.MEIKO_WXS,
    new CharacterConfig(
      'MEIKO (Wonderlands×Showtime)',
      '#dd4444',
      'chr_sd_50_01.png'
    ),
  ],
  [
    Character.MEIKO_N25,
    new CharacterConfig(
      'MEIKO (25-ji, Nightcord de.)',
      '#dd4444',
      'chr_sd_51_01.png'
    ),
  ],
  // VIRTUAL SINGER / KAITO
  [
    Character.KAITO_VS,
    new CharacterConfig('KAITO', '#3366cc', 'chr_sd_26_01.png'),
  ],
  [
    Character.KAITO_LN,
    new CharacterConfig('KAITO (Leo/need)', '#3366cc', 'chr_sd_52_01.png'),
  ],
  [
    Character.KAITO_MMJ,
    new CharacterConfig(
      'KAITO (MORE MORE JUMP!)',
      '#3366cc',
      'chr_sd_53_01.png'
    ),
  ],
  [
    Character.KAITO_VBS,
    new CharacterConfig(
      'KAITO (Vivid BAD SQUAD)',
      '#3366cc',
      'chr_sd_54_01.png'
    ),
  ],
  [
    Character.KAITO_WXS,
    new CharacterConfig(
      'KAITO (Wonderlands×Showtime)',
      '#3366cc',
      'chr_sd_55_01.png'
    ),
  ],
  [
    Character.KAITO_N25,
    new CharacterConfig(
      'KAITO (25-ji, Nightcord de.)',
      '#3366cc',
      'chr_sd_56_01.png'
    ),
  ],
]);

export { characterConfigMap };
