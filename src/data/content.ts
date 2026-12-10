export const hero = {
  eyebrow: 'The girl who makes the world beautiful',
  title: 'Some Beauty Needs No Introduction.',
  support:
    'A beautiful soul, a caring heart, and a smile that deserves its own little universe.',
  image: `${import.meta.env.BASE_URL}images/hero-portrait.jpg`,
  lqip: `${import.meta.env.BASE_URL}images/hero-blur.jpg`,
};

export const nurse = {
  eyebrow: 'Her heart is her superpower',
  title: 'Behind every caring hand, is a beautiful heart.',
  lines: [
    'She brings comfort when someone needs hope, kindness when someone needs strength, and care when someone needs healing.',
    'Some heroes wear capes. Some wear a nurse’s uniform.',
  ],
  caption: 'Long shifts. Quiet strength. A gentleness that never runs out.',
};

export interface GalleryItem {
  src: string;
  title: string;
  label: string;
  caption: string;
  meta: string;
  ratio: 'portrait' | 'landscape' | 'square';
  grade: string;
}

export const gallery: GalleryItem[] = [
  {
    src: `${import.meta.env.BASE_URL}images/gallery-1.jpg`,
    title: 'The Golden Hour Smile',
    label: 'Editorial I',
    caption: 'The kind of smile that turns an ordinary afternoon into a memory.',
    meta: 'Light: champagne · Mood: golden',
    ratio: 'portrait',
    grade: 'from-champagne/25 to-rosegold/10',
  },
  {
    src: `${import.meta.env.BASE_URL}images/gallery-2.jpg`,
    title: 'A Quiet Kind of Grace',
    label: 'Editorial II',
    caption: 'Soft light, softer heart. Some people simply glow.',
    meta: 'Light: lavender · Mood: dreamy',
    ratio: 'landscape',
    grade: 'from-lavender/25 to-blush/10',
  },
  {
    src: `${import.meta.env.BASE_URL}images/gallery-3.jpg`,
    title: 'Eyes Full of Kindness',
    label: 'Editorial III',
    caption: 'Look closely — that is what gentleness looks like.',
    meta: 'Light: rose · Mood: intimate',
    ratio: 'square',
    grade: 'from-blush/30 to-plum/10',
  },
  {
    src: `${import.meta.env.BASE_URL}images/gallery-4.jpg`,
    title: 'The Girl in the Morning Light',
    label: 'Editorial IV',
    caption: 'Pearl-white mornings, and her quiet warmth in the middle of it.',
    meta: 'Light: pearl · Mood: airy',
    ratio: 'square',
    grade: 'from-pearl/25 to-lavender/10',
  },
  {
    src: `${import.meta.env.BASE_URL}images/gallery-5.jpg`,
    title: 'Her Little Universe',
    label: 'Editorial V',
    caption: 'Every frame of her feels like the cover of a story worth reading.',
    meta: 'Light: blush · Mood: romantic',
    ratio: 'portrait',
    grade: 'from-blush/30 to-champagne/10',
  },
];

export const compliments = [
  'Your smile is a little sunshine.',
  'Your kindness is your real beauty.',
  'Even flowers would stop to admire your grace.',
  'Your presence makes ordinary moments special.',
  'You carry softness like it is a kind of strength.',
  'The world is gentler where you have been.',
  'Your laugh could make a grey day bloom.',
  'You look like a poem someone forgot to finish.',
  'Some people shine. You quietly glow.',
  'If calm had a face, it would look a lot like you.',
  'You make caring look beautiful.',
  'One smile from you and the whole room softens.',
];

export const poem = [
  'Like butterflies dancing in the morning light,',
  'You make ordinary moments feel bright.',
  'Like flowers blooming after the rain,',
  'Your smile brings sunshine again and again.',
  'A caring heart, a gentle soul,',
  'A beautiful spirit that makes the world whole.',
  'And even among a million stars above,',
  'Some people simply deserve a little extra love.',
];

export const finale = {
  title: 'Never stop being beautiful,\ninside and out.',
  lines: ['If this little universe made you smile,', 'then it has already served its purpose.'],
  wishMessage:
    'Wish received, and quietly kept. Whatever you asked for tonight — I hope life answers it gently, in its own beautiful time.',
};

export const nav = [
  { id: 'hero', label: 'Her' },
  { id: 'nurse', label: 'Heart' },
  { id: 'butterflies', label: 'Magic' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'poem', label: 'Poem' },
  { id: 'finale', label: 'Wish' },
];
