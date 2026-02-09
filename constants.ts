
import { Destination, Festival, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'coastal', label: 'Coastal', icon: 'water_drop' },
  { id: 'mountains', label: 'Mountains', icon: 'landscape' },
  { id: 'desert', label: 'Desert', icon: 'sunny' },
  { id: 'forests', label: 'Forests', icon: 'forest' },
];

export const TRENDING_DESTINATIONS: Destination[] = [
  {
    id: 'big-sur',
    name: 'Big Sur',
    description: 'The ultimate coastal road trip through central California.',
    tag: 'Iconic',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCE0MCMDZdGQq_tyUTEOFqQuyLtz2u6Oh8Nca6oibTok_shgexNr72UAT-w5H98NjesGQj6p1z4roOF2SiFbAgX1ShrbpiZURzhLV4F9DcXB2pB75o7TzjriceXyJP8NYn5DCfqghtxMnkSrZvM9-GBkh3wmUSPTse_38rJGA4YvFVIGAY0JNQZvr_rM9Y-mSz-Ml5pFm-Q8uSlrIWlpTuZmo36XjR3VvGhqHqireIlBAiDwXEZ_Ps1t5OOlml2nSoz4IJzR84FlQw'
  },
  {
    id: 'yosemite',
    name: 'Yosemite',
    description: 'Towering granite cliffs and giant sequoia groves.',
    tag: 'Adventure',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsmy04D8XZaEQrVtNGxy64y5CyLC2tVOxuOXegbrAPfMBIfDlqzCreyiEKOn7Fp49Y5dOTSnf-0OYVAdpEVfOUPssxwHgumtX-3iGIkTWnSlpLf5dgfdjW-cOF9YBPj38Yc0fCh6MZ8aq8hclp8JW1euc8iuzRlX98x9Pc7ma3GwpqGekEd-00QE32VQL6L3HcT6RvdoRtDIOp5apHtqHuqBF__iLXhndo5qmIU-Z5IzA40sBzdloK5fg70Nsu5gZsjCELF-gzCks'
  }
];

export const FESTIVALS: Festival[] = [
  {
    id: 'coachella-2024',
    name: 'Coachella 2024',
    location: 'Indio, CA',
    date: 'April 12-21',
    status: 'Tickets Available',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8jIdNZPuukPUUM4b5tehvERaJOZJmW3GoyFRJm_yTZuftL9wzwlqw2S-mFV4qf4Q91FnLSauQA3au1nTRpvVSPmOEWhnd-NbIf7RBqVjuL6uL7H_HTgvMLfpjaH4UQ1Bb4K0_yLwqG2Iwp9pHdJ-UR5TNSecGrn0IlCcFk---HmqRkKnk2XpG0Fq9yIB4-orTVdvZYm6Jc9NtYJhlsVxEcg7KIOXEQiYCNkS1EllI2yM3bUNZmiib9tpLyFTggRYQ9ZJpsNP-m-8'
  },
  {
    id: 'outside-lands',
    name: 'Outside Lands',
    location: 'San Francisco',
    date: 'Aug 9-11',
    status: 'Pre-sale July',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUDOfuIyblErWNXStbw36qTso_w81ezSq3sUS3XineOja5V4Z5NSwCIfZGGMLMwtKnJC2_bUBmFFkchTfgV8vf1ftz9avb94oQEtuP15ulqbGKScC7foTnVfKqN4U69RzpHuHdmqMnjfW5I4fpsOc3DRVYW9aCOYcMA3o9CIJOl_2R26VDwOz2xvSCHBxni7enS9RMSG75tGv_tHXvfUXb697i4mgYAmitymasD5tkYeAwiThX6pkqZSBrU-ni_C6_4Diy3w40WdM'
  }
];
