/**
 * Omar Faruk Miah — Achievements & Certificates Data (EN + BN Ready)
 * Supports multi-category tags (`categories: [...]`) so a single
 * certificate can appear under International, National, STEM, Tech & AI,
 * Creative, Skills, Quizzes, Leadership, and Verified filters.
 */
window.ACHIEVEMENTS_DATA = {
  folder: 'assets/images/certificates/',
  categories: [
    { key: 'all',           en: 'All',              bn: 'সবগুলো' },
    { key: 'international', en: 'International',    bn: 'আন্তর্জাতিক' },
    { key: 'national',      en: 'National',         bn: 'জাতীয়' },
    { key: 'verified',      en: 'Verified',         bn: 'ভেরিফায়েড' },
    { key: 'stem',          en: 'STEM & Olympiads', bn: 'STEM ও অলিম্পিয়াড' },
    { key: 'tech',          en: 'Tech & AI',        bn: 'টেক ও এআই' },
    { key: 'creative',      en: 'Creative & Design',bn: 'ক্রিয়েটিভ ও ডিজাইন' },
    { key: 'skills',        en: 'Skills & Comm.',   bn: 'স্কিল ও কমিউনিকেশন' },
    { key: 'quizzes',       en: 'Quizzes & Contests', bn: 'কুইজ ও প্রতিযোগিতা' },
    { key: 'leadership',    en: 'Leadership & Ideas', bn: 'লিডারশিপ ও আইডিয়া' }
  ],
  items: [
    {
      id: 'iphyc-2026',
      image: 'assets/images/certificates/iphyc-2026.webp',
      category: 'stem',
      categories: ['international', 'stem', 'verified'],
      featured: true,
      year: '2026',
      credentialId: 'QR-2026-1044DCECA076',
      verifyUrl: 'https://iphyc.org/verify',
      en: {
        title: 'International Physics Competition 2026 — Qualification Round',
        shortTitle: 'IPhyC 2026 · Qualification',
        issuer: 'International Physics Competition (IPhyC)',
        date: '16 November 2026',
        type: 'Special Honour Certificate',
        categoryLabel: 'International · STEM & Olympiads · Physics',
        description: 'Successfully participated in the 2026 Qualification Round of the international physics competition for high school and university students, earning a special honour for submitting a digitally written solution document.'
      },
      bn: {
        title: 'ইন্টারন্যাশনাল ফিজিক্স কম্পিটিশন ২০২৬ — কোয়ালিফিকেশন রাউন্ড',
        shortTitle: 'IPhyC 2026 · কোয়ালিফিকেশন',
        issuer: 'International Physics Competition (IPhyC)',
        date: '১৬ নভেম্বর ২০২৬',
        type: 'স্পেশাল অনার সার্টিফিকেট',
        categoryLabel: 'আন্তর্জাতিক · STEM ও অলিম্পিয়াড · ফিজিক্স',
        description: 'হাই স্কুল ও বিশ্ববিদ্যালয় শিক্ষার্থীদের আন্তর্জাতিক ফিজিক্স কম্পিটিশনের ২০২৬ সালের কোয়ালিফিকেশন রাউন্ডে সফল অংশগ্রহণ এবং ডিজিটালি লেখা সমাধানপত্র জমা দেওয়ায় বিশেষ সম্মাননা (Special Honour) অর্জন।'
      }
    },
    {
      id: 'iymc-2026',
      image: 'assets/images/certificates/iymc-2026.webp',
      category: 'stem',
      categories: ['international', 'stem', 'verified'],
      featured: true,
      year: '2026',
      credentialId: 'QR-2026-103A9C513691',
      verifyUrl: 'https://iymc.info/en/verify',
      en: {
        title: 'International Youth Math Challenge 2026 — Qualification Round',
        shortTitle: 'IYMC 2026 · Qualification',
        issuer: 'International Youth Math Challenge (IYMC)',
        date: '12 October 2026',
        type: 'Special Honour Certificate',
        categoryLabel: 'International · STEM & Olympiads · Math',
        description: 'Qualified through the 2026 Qualification Round of the global mathematics competition for high school and university students, receiving a special honour for submitting a digitally written solution document.'
      },
      bn: {
        title: 'ইন্টারন্যাশনাল ইয়ুথ ম্যাথ চ্যালেঞ্জ ২০২৬ — কোয়ালিফিকেশন রাউন্ড',
        shortTitle: 'IYMC 2026 · কোয়ালিফিকেশন',
        issuer: 'International Youth Math Challenge (IYMC)',
        date: '১২ অক্টোবর ২০২৬',
        type: 'স্পেশাল অনার সার্টিফিকেট',
        categoryLabel: 'আন্তর্জাতিক · STEM ও অলিম্পিয়াড · ম্যাথ',
        description: 'আন্তর্জাতিক ম্যাথ কম্পিটিশনের ২০২৬ সালের কোয়ালিফিকেশন রাউন্ডে সফল অংশগ্রহণ এবং ডিজিটালি লেখা সমাধানপত্র জমা দেওয়ায় বিশেষ সম্মাননা (Special Honour) অর্জন।'
      }
    },
    {
      id: 'canva-ai-essentials-2026',
      image: 'assets/images/certificates/canva-ai-essentials-2026.webp',
      category: 'tech',
      categories: ['international', 'tech', 'creative', 'skills'],
      featured: true,
      year: '2026',
      credentialId: '307977',
      en: {
        title: 'AI Essentials 2026',
        shortTitle: 'Canva AI Essentials 2026',
        issuer: 'Canva Design School (The Canva Team)',
        date: '21 December 2026',
        type: 'Certified Course Completion',
        categoryLabel: 'International · Tech & AI · Creative',
        description: 'Completed the Canva Certified AI Essentials 2026 course covering practical AI workflows and creative productivity tools.'
      },
      bn: {
        title: 'এআই এসেনশিয়ালস ২০২৬ (AI Essentials 2026)',
        shortTitle: 'Canva AI Essentials 2026',
        issuer: 'ক্যানভা ডিজাইন স্কুল (The Canva Team)',
        date: '২১ ডিসেম্বর ২০২৬',
        type: 'সার্টিফায়েড কোর্স সম্পন্ন',
        categoryLabel: 'আন্তর্জাতিক · টেক ও এআই · ক্রিয়েটিভ',
        description: 'আধুনিক এআই ওয়ার্কফ্লো ও ক্রিয়েটিভ টুলের ব্যবহার বিষয়ে ক্যানভা ডিজাইন স্কুলের সার্টিফায়েড কোর্স সম্পন্ন।'
      }
    },
    {
      id: 'gp-art-of-communication-2026',
      image: 'assets/images/certificates/gp-art-of-communication-2026.webp',
      category: 'skills',
      categories: ['national', 'skills'],
      featured: true,
      year: '2026',
      en: {
        title: 'Art of Communication — Certificate of Excellence',
        shortTitle: 'Art of Communication',
        issuer: 'Grameenphone Academy',
        date: '14 March 2026',
        type: 'Certificate of Excellence',
        categoryLabel: 'National · Skills & Communication',
        description: 'Earned a Certificate of Excellence for completing the Art of Communication course focused on effective verbal, written, and professional communication.'
      },
      bn: {
        title: 'আর্ট অব কমিউনিকেশন — সার্টিফিকেট অব এক্সিলেন্স',
        shortTitle: 'আর্ট অব কমিউনিকেশন',
        issuer: 'গ্রামীণফোন একাডেমি',
        date: '১৪ মার্চ ২০২৬',
        type: 'সার্টিফিকেট অব এক্সিলেন্স',
        categoryLabel: 'জাতীয় · স্কিল ও কমিউনিকেশন',
        description: 'কার্যকর ও পেশাদার যোগাযোগ দক্ষতা বিষয়ে গ্রামীণফোন একাডেমি থেকে সার্টিফিকেট অব এক্সিলেন্স অর্জন।'
      }
    },
    {
      id: 'gp-2d-animation-2025',
      image: 'assets/images/certificates/gp-2d-animation-2025.webp',
      category: 'creative',
      categories: ['national', 'creative', 'tech', 'skills'],
      featured: true,
      year: '2025',
      en: {
        title: 'Introduction to 2D Animation — Certificate of Excellence',
        shortTitle: 'Intro to 2D Animation',
        issuer: 'Grameenphone Academy (Animation with Shinchon)',
        date: '10 August 2025',
        type: 'Certificate of Excellence',
        categoryLabel: 'National · Creative & Design · 2D Animation',
        description: 'Awarded a Certificate of Excellence for successfully completing the foundational 2D animation program in collaboration with Animation with Shinchon.'
      },
      bn: {
        title: 'ইন্ট্রোডাকশন টু টুডি অ্যানিমেশন — সার্টিফিকেট অব এক্সিলেন্স',
        shortTitle: 'টুডি অ্যানিমেশন',
        issuer: 'গ্রামীণফোন একাডেমি (অ্যানিমেশন উইথ শিনচন)',
        date: '১০ আগস্ট ২০২৫',
        type: 'সার্টিফিকেট অব এক্সিলেন্স',
        categoryLabel: 'জাতীয় · ক্রিয়েটিভ ও ডিজাইন · টুডি অ্যানিমেশন',
        description: 'অ্যানিমেশন উইথ শিনচনের সহযোগিতায় গ্রামীণফোন একাডেমি আয়োজিত টুডি অ্যানিমেশন কোর্স সফলভাবে সম্পন্ন করে সার্টিফিকেট অব এক্সিলেন্স অর্জন।'
      }
    },
    {
      id: 'buft-bnqc-2026',
      image: 'assets/images/certificates/buft-bnqc-2026.webp',
      category: 'quizzes',
      categories: ['national', 'quizzes'],
      featured: false,
      group: 'BUFT BNQC (2025 & 2026)',
      year: '2026',
      en: {
        title: 'BUFT National Quiz Competition (BNQC 2.0), 2026',
        shortTitle: 'BUFT BNQC 2.0 · 2026',
        issuer: 'BGMEA University of Fashion & Technology (BUFT)',
        date: '25 October 2026',
        type: 'Certificate of Participation',
        categoryLabel: 'National · Quizzes & Contests · BNQC Series',
        description: 'Participated in the national-level BUFT National Quiz Competition (BNQC 2.0) held at BGMEA University of Fashion & Technology, demonstrating general knowledge, analytical thinking, and healthy competitive spirit.'
      },
      bn: {
        title: 'বিইউএফটি জাতীয় কুইজ প্রতিযোগিতা (BNQC 2.0), ২০২৬',
        shortTitle: 'বিইউএফটি কুইজ ২.০ · ২০২৬',
        issuer: 'বিজিএমইএ ইউনিভার্সিটি অব ফ্যাশন অ্যান্ড টেকনোলজি (BUFT)',
        date: '২৫ অক্টোবর ২০২৬',
        type: 'অংশগ্রহণ সার্টিফিকেট',
        categoryLabel: 'জাতীয় · কুইজ ও প্রতিযোগিতা · BNQC সিরিজ',
        description: 'বিজিএমইএ ইউনিভার্সিটি অব ফ্যাশন অ্যান্ড টেকনোলজি (BUFT) আয়োজিত জাতীয় কুইজ প্রতিযোগিতা (BNQC 2.0)-এ অংশগ্রহণ।'
      }
    },
    {
      id: 'buft-bnqc-2025',
      image: 'assets/images/certificates/buft-bnqc-2025.webp',
      category: 'quizzes',
      categories: ['national', 'quizzes'],
      featured: false,
      group: 'BUFT BNQC (2025 & 2026)',
      year: '2025',
      en: {
        title: 'BUFT National Quiz Competition (BNQC), 2025',
        shortTitle: 'BUFT BNQC · 2025',
        issuer: 'BGMEA University of Fashion & Technology (BUFT)',
        date: '2025',
        type: 'Certificate of Participation',
        categoryLabel: 'National · Quizzes & Contests · BNQC Series',
        description: 'Participated in the 2025 edition of the BUFT National Quiz Competition (BNQC) hosted by BGMEA University of Fashion & Technology.'
      },
      bn: {
        title: 'বিইউএফটি জাতীয় কুইজ প্রতিযোগিতা (BNQC), ২০২৫',
        shortTitle: 'বিইউএফটি কুইজ · ২০২৫',
        issuer: 'বিজিএমইএ ইউনিভার্সিটি অব ফ্যাশন অ্যান্ড টেকনোলজি (BUFT)',
        date: '২০২৫',
        type: 'অংশগ্রহণ সার্টিফিকেট',
        categoryLabel: 'জাতীয় · কুইজ ও প্রতিযোগিতা · BNQC সিরিজ',
        description: 'বিজিএমইএ ইউনিভার্সিটি অব ফ্যাশন অ্যান্ড টেকনোলজি (BUFT) আয়োজিত জাতীয় কুইজ প্রতিযোগিতা ২০২৫-এ অংশগ্রহণ।'
      }
    },
    {
      id: 'youth-idea-contest-2026',
      image: 'assets/images/certificates/youth-idea-contest-2026.webp',
      category: 'leadership',
      categories: ['national', 'quizzes', 'leadership'],
      featured: false,
      year: '2026',
      en: {
        title: 'Youth Idea Contest – 2026',
        shortTitle: 'Youth Idea Contest 2026',
        issuer: 'Bangladesh Islami Chhatrashibir (Jagannath University Campus, Bangladesh)',
        date: '06 February 2026',
        type: 'Certificate of Participation',
        categoryLabel: 'National · Leadership & Ideas · Innovation',
        description: 'Presented a research-based innovative proposal addressing good governance, justice, and social development in Bangladesh at the Youth Idea Contest 2026 held at Jagannath University Campus.'
      },
      bn: {
        title: 'ইয়ুথ আইডিয়া কনটেস্ট – ২০২৬',
        shortTitle: 'ইয়ুথ আইডিয়া কনটেস্ট ২০২৬',
        issuer: 'বাংলাদেশ ইসলামী ছাত্রশিবির (জগন্নাথ বিশ্ববিদ্যালয় ক্যাম্পাস, বাংলাদেশ)',
        date: '৬ ফেব্রুয়ারি ২০২৬',
        type: 'অংশগ্রহণ সার্টিফিকেট',
        categoryLabel: 'জাতীয় · লিডারশিপ ও আইডিয়া · ইনোভেশন',
        description: 'জগন্নাথ বিশ্ববিদ্যালয় ক্যাম্পাসে আয়োজিত ইয়ুথ আইডিয়া কনটেস্ট ২০২৬-এ সুশাসন, ন্যায়বিচার ও সামাজিক উন্নয়ন বিষয়ে গবেষণামূলক উদ্ভাবনী প্রস্তাবনা উপস্থাপন ও অংশগ্রহণ।'
      }
    },
    {
      id: 'alkhwarizmi-math-olympiad-2025',
      image: 'assets/images/certificates/alkhwarizmi-math-olympiad-2025.webp',
      category: 'stem',
      categories: ['national', 'stem'],
      featured: false,
      year: '2026',
      regNo: '270031',
      en: {
        title: 'Math Olympiad — Al-Khwarizmi Science Fest 2025',
        shortTitle: 'Al-Khwarizmi Math Olympiad',
        issuer: 'Central Science Department, Bangladesh Islami Chhatrashibir',
        date: '29–30 January 2026 (Issued: 30 January 2026)',
        type: 'Certificate of Participation · Higher Secondary',
        categoryLabel: 'National · STEM & Olympiads · Math',
        description: 'Participated in the Math Olympiad (Higher Secondary category) at the Al-Khwarizmi Science Fest 2025, held on 29–30 January 2026.'
      },
      bn: {
        title: 'ম্যাথ অলিম্পিয়াড — আল-খোয়ারিজমি সায়েন্স ফেস্ট ২০২৫',
        shortTitle: 'আল-খোয়ারিজমি ম্যাথ অলিম্পিয়াড',
        issuer: 'কেন্দ্রীয় বিজ্ঞান বিভাগ, বাংলাদেশ ইসলামী ছাত্রশিবির',
        date: '২৯–৩০ জানুয়ারি ২০২৬ (ইস্যু: ৩০ জানুয়ারি ২০২৬)',
        type: 'অংশগ্রহণ সার্টিফিকেট · হায়ার সেকেন্ডারি',
        categoryLabel: 'জাতীয় · STEM ও অলিম্পিয়াড · ম্যাথ',
        description: '২৯–৩০ জানুয়ারি ২০২৬ তারিখে অনুষ্ঠিত আল-খোয়ারিজমি সায়েন্স ফেস্ট ২০২৫-এর ম্যাথ অলিম্পিয়াডে (হায়ার সেকেন্ডারি ক্যাটাগরি) অংশগ্রহণ।'
      }
    }
  ]
};
