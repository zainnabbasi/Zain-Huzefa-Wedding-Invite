export interface Ceremony {
  id: 'nikah' | 'baraat' | 'walima';
  chapterNumber: string;
  title: string;
  subtitle: string;
  date: string;
  shortDate: string;
  time: string;
  timingNote?: string;
  venue: string;
  address: string;
  mapUrl: string;
  watercolorImage: string;
  imageAlt: string;
  washClass: string;
  accentLabel: string;
  blessingLine: string;
}

export const WEDDING_DATA = {
  couple: {
    groomFirst: 'Zain',
    groomFull: 'Zain Abbasi',
    brideFirst: 'Huzefa',
    brideFull: 'Huzefa Siddiqui',
    monogram: 'ZH',
    dateRange: '15 – 16 January 2027',
    city: 'Ahmedabad, Gujarat',
  },
  lineage: {
    groomParents: 'Rizvana Abbasi & Naimuddin Abbasi',
    brideParents: 'Sitvatjaha Siddiqui & Zuber Siddiqui',
    hostLine: 'Rizvana Abbasi & Naimuddin Abbasi',
    familyName: 'The Abbasi Family',
  },
  bismillah: {
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
  },
  nikahTargetIso: '2027-01-15T10:00:00+05:30',
  monogramArchImage: '/src/assets/images/monogram_arch_1795930639385.jpg',
  memorial: {
    heading: 'In Loving Memory',
    note: 'Remembering our beloved elders whose prayers, grace, and enduring love continue to bless this family and guide every joyous milestone.',
    honorees: [
      'Lt. Zahiruddin Imamuddin Abbasi',
      'Lt. Nasiruddiin Imamuddin Abbasi',
    ],
  },
  ceremonies: [
    {
      id: 'nikah',
      chapterNumber: '01',
      title: 'Nikah Ceremony',
      subtitle: 'Sacred Solemnization',
      date: 'Friday, 15 January 2027',
      shortDate: '15 Jan · Morning',
      time: '10:00 AM',
      timingNote: 'Please join us for the sacred Nikah solemnization and prayers.',
      venue: 'Hazrat Shah Wajihuddin Alvi Dargah',
      address: 'Saiyedwada, Khanpur, Ahmedabad – 380001',
      mapUrl: 'https://maps.app.goo.gl/ZMFrxysXo8ncMpdY7',
      watercolorImage: '/src/assets/images/nikah_dargah_1795930640619.jpg',
      imageAlt:
        'Hand-painted watercolor illustration of an arched Indo-Islamic heritage courtyard adorned with morning light, antique gold lanterns, and blush rose garlands.',
      washClass:
        'bg-gradient-to-b from-[#FAF4F7] via-[#F4E6EF] to-[#FAF4F7]',
      accentLabel: 'Morning Blessing',
      blessingLine: 'Two hearts united in faith, serenity, and morning light.',
    },
    {
      id: 'baraat',
      chapterNumber: '02',
      title: 'Jashn-e-Baraat',
      subtitle: 'Evening Celebration & Dinner',
      date: 'Friday, 15 January 2027',
      shortDate: '15 Jan · Evening',
      time: 'Baad Namaz-e-Maghrib',
      timingNote: 'After Maghrib prayers',
      venue: 'MD Farm',
      address: 'Khodiyarnagar, Behrampura, Ahmedabad – 382405',
      mapUrl: 'https://maps.app.goo.gl/kBvSQCiRR3yy3SN87',
      watercolorImage: '/src/assets/images/baraat_garden_1795930642063.jpg',
      imageAlt:
        'Hand-painted watercolor illustration of a twilight garden courtyard illuminated with glowing brass lanterns, fairy lights, and cascading orchid bougainvillea.',
      washClass:
        'bg-gradient-to-b from-[#FAF4F7] via-[#EFE0EB] to-[#FAF4F7]',
      accentLabel: 'Twilight Gathering',
      blessingLine: 'Lanterns, warm hospitality, and joyous celebration at dusk.',
    },
    {
      id: 'walima',
      chapterNumber: '03',
      title: 'Dawat-e-Walima',
      subtitle: 'Wedding Reception Banquet',
      date: 'Saturday, 16 January 2027',
      shortDate: '16 Jan · Night',
      time: 'Baad Namaz-e-Isha',
      timingNote: 'After Isha prayers',
      venue: 'MH Farm',
      address: 'Opp. Sheetal Party Plot, Nariman Pura, Ahmedabad – 382210',
      mapUrl: 'https://maps.app.goo.gl/X8DghZpXi7GeLVpd6',
      watercolorImage: '/src/assets/images/walima_pavilion_1795930643507.jpg',
      imageAlt:
        'Hand-painted watercolor illustration of a starlit evening wedding pavilion draped in ivory silk canopies, floral rose hoops, and glowing antique gold candelabras.',
      washClass:
        'bg-gradient-to-b from-[#FAF4F7] via-[#F2E2EC] to-[#FAF4F7]',
      accentLabel: 'Starlit Banquet',
      blessingLine: 'An evening of gratitude, feasting, and blessings under the stars.',
    },
  ] as Ceremony[],
} as const;
