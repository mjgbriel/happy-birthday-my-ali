/**
 * Centralized editable configuration for "Happy Birthday, My Love ❤️ – A Journey of Us".
 * You can edit these values directly here, or customize them live using the
 * "Personalize" panel in the website (saved in browser localStorage).
 */

export const DEFAULT_SITE_CONFIG = {
  girlfriendName: 'My Dearest Love',
  senderName: 'Yours Always',
  heroTitle: 'HAPPY BIRTHDAY, MY LOVE!',
  heroSubtitle: 'To the most beautiful person in my world.',
  defaultMusic: {
    title: 'Thank God I Found You',
    subtitle: 'Cover by BuDaKhel',
    youtubeId: 'AsCeQkER9XY',
    youtubeUrl: 'https://www.youtube.com/watch?v=AsCeQkER9XY',
  },
  relationshipStartDate: '2024-02-14T00:00:00',
  videoSectionTitle: 'OUR LITTLE WORLD, OUR BEAUTIFUL MEMORIES.',
  finalQuote: 'IF I COULD CHOOSE AGAIN, I WOULD STILL CHOOSE YOU. ❤️',
  finalMessage:
    'Thank you for being my favorite hello, my safest place, and the brightest chapter of my life. Happy Birthday, my love—may every dream you hold close blossom this year and always.',
  loveLetter: `Happy Birthday, my love! ❤️

Today is all about you, the person who makes my world brighter and my days more meaningful. I am grateful for every laugh, every memory, every moment, and every little thing we share.

I hope this new chapter of your life brings you happiness, success, good health, and everything your heart wishes for.

No matter what happens, I hope you always remember how special you are to me.

I love you so much. Happy Birthday, my beautiful girl! ❤️`,

  timelineMilestones: [
    {
      id: 'first-met',
      category: 'The Beginning',
      date: 'Edit Date • Our First Hello',
      title: 'When We First Met',
      message:
        'The moment our paths crossed, something quietly shifted inside my world. I had no idea yet that you would become my favorite person and my greatest blessing.',
      icon: 'sparkles',
    },
    {
      id: 'first-photo',
      category: 'Captured Magic',
      date: 'Edit Date • First Snapshot',
      title: 'Our First Picture Together',
      message:
        'A single frame that holds a thousand butterflies. Looking back at our very first photo together still makes my heart smile the exact same way.',
      icon: 'camera',
    },
    {
      id: 'favorite-memories',
      category: 'Everyday Joy',
      date: 'Edit Date • Endless Laughs',
      title: 'Our Favorite Memories',
      message:
        'Late-night talks, effortless laughter, quiet car rides, and the smallest ordinary moments that somehow became extraordinary simply because you were there.',
      icon: 'heart',
    },
    {
      id: 'special-milestones',
      category: 'Dates Close to My Heart',
      date: 'Edit Date • Special Milestones',
      title: 'Special Dates & Milestones',
      message:
        'Every anniversary, celebration, and quiet promise we have kept along the way has only made me fall deeper in love with the life we are building.',
      icon: 'calendar',
    },
    {
      id: 'our-adventures',
      category: 'Exploring Together',
      date: 'Edit Date • New Horizons',
      title: 'Our Adventures Together',
      message:
        'No matter where we go or what awaits us ahead, every road feels like home as long as my hand is in yours.',
      icon: 'compass',
    },
  ],

  romanticMessages: [
    'You are my favorite notification, my sweetest daydream, and my forever home.',
    'In a world full of temporary things, loving you is my favorite certainty.',
    'Every smile of yours still steals my breath like the very first time.',
    'If I could bottle the feeling of holding your hand, I would carry it everywhere.',
    'You make even the quietest Tuesday feel like a celebration worth remembering.',
    'Thank you for loving me in all the soft, unspoken ways you do every day.',
    'My heart chose you once, and it chooses you again in every single heartbeat.',
    'May this birthday bring you back even a fraction of the happiness you give me.',
  ],

  giftSurprises: [
    {
      title: 'Endless Love & Gratitude',
      note: 'A lifetime promise to celebrate you, support your dreams, and hold your hand through every season.',
    },
    {
      title: 'A Special Birthday Date Night',
      note: 'Good food, warm lights, your favorite dessert, and an evening dedicated entirely to spoiling you.',
    },
    {
      title: '1,000 Unconditional Hugs & Kisses',
      note: 'Redeemable anytime, anywhere—especially on sleepy mornings and long days.',
    },
  ],
};

const STORAGE_KEY = 'romantic-birthday-site-config-v1';

export function loadSiteConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      timelineMilestones:
        Array.isArray(parsed.timelineMilestones) && parsed.timelineMilestones.length > 0
          ? parsed.timelineMilestones
          : DEFAULT_SITE_CONFIG.timelineMilestones,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetSiteConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_SITE_CONFIG;
}
