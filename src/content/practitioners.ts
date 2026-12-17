import type { Practitioner } from './types';

/*
 * Biographies condensed from the current acupuncture page. No practitioner photographs are
 * published until the business supplies approved portraits — the UI shows a typographic
 * portrait plate instead. Never substitute stock or AI-generated faces for real people.
 */
export const practitioners: Practitioner[] = [
  {
    slug: 'george-shi',
    name: 'JianMin (George) Shi',
    credentials: 'L.Ac.',
    role: {
      en: 'Owner · Licensed Acupuncturist',
      es: 'Propietario · Acupunturista con licencia',
      'zh-CN': '店主 · 执照针灸师',
    },
    shortBio: {
      en: 'More than thirty years in Eastern medicine and therapeutic massage. George personally vets and trains every therapist at the spa.',
      es: 'Más de treinta años en medicina oriental y masaje terapéutico. George selecciona y forma personalmente a cada terapeuta del spa.',
      'zh-CN': '从事东方医学与治疗性按摩逾三十年，亲自甄选并培训店内每一位按摩师。',
    },
    bio: {
      en: [
        'George has devoted his life to the study and practice of Chinese medicine. His roots in the medicine trace back to his early twenties, and in 1990 he attended Peking University in Beijing — an experience that shaped the depth of thought and discipline he brings to his practice today.',
        'After moving to the United States, he earned a master’s degree in Human Physiology and completed his acupuncture training with honors. He opened A Beautiful Day Spa with his family in 2008.',
        'Today George continues to live and breathe acupuncture. When he isn’t treating patients, he is often studying, writing, or exchanging knowledge with fellow practitioners.',
      ],
      es: [
        'George ha dedicado su vida al estudio y la práctica de la medicina china. Sus raíces en esta medicina se remontan a sus primeros veinte años, y en 1990 asistió a la Universidad de Pekín, una experiencia que marcó la profundidad y la disciplina que aporta hoy a su práctica.',
        'Tras mudarse a Estados Unidos, obtuvo una maestría en Fisiología Humana y completó su formación en acupuntura con honores. En 2008 abrió A Beautiful Day Spa junto a su familia.',
        'Hoy George sigue viviendo la acupuntura a diario. Cuando no atiende pacientes, suele estudiar, escribir o intercambiar conocimientos con otros profesionales.',
      ],
      'zh-CN': [
        '施建民毕生致力于中医的研习与实践。他二十出头便与中医结缘，1990 年就读于北京大学，这段经历塑造了他至今在诊疗中所秉持的深度与严谨。',
        '移居美国后，他取得人体生理学硕士学位，并以优异成绩完成针灸专业训练。2008 年，他与家人一起创办了 A Beautiful Day Spa。',
        '如今，他依然全心投入针灸。不出诊时，他常常在学习、写作，或与同行交流切磋。',
      ],
    },
    education: {
      en: [
        'Peking University, Beijing (1990)',
        'M.S., Human Physiology',
        'Acupuncture training, completed with honors',
      ],
      es: [
        'Universidad de Pekín, Pekín (1990)',
        'Maestría en Fisiología Humana',
        'Formación en acupuntura, completada con honores',
      ],
      'zh-CN': ['北京大学（1990 年）', '人体生理学硕士', '针灸专业训练（优异成绩结业）'],
    },
    status: 'needs-owner-review',
  },
  {
    slug: 'benjamin-leventer',
    name: 'Benjamin Leventer',
    credentials: 'DAIM, L.Ac.',
    role: {
      en: 'Licensed Acupuncturist',
      es: 'Acupunturista con licencia',
      'zh-CN': '执照针灸师',
    },
    shortBio: {
      en: 'A doctorate in Acupuncture and Integrative Medicine, fluent Mandarin, and a thoughtful, highly attentive way of tailoring each treatment.',
      es: 'Doctorado en Acupuntura y Medicina Integrativa, mandarín fluido y una forma atenta y reflexiva de adaptar cada tratamiento.',
      'zh-CN': '针灸与整合医学博士，中文流利，细致用心地为每位患者调整治疗。',
    },
    bio: {
      en: [
        'Ben is deeply devoted to Chinese medicine and brings warmth and depth to his work as an acupuncturist. Shaped by his own healing journey, he immersed himself in acupuncture, integrative medicine and the classical principles behind individualized care.',
        'He learned Mandarin as part of a deeper commitment to understanding Chinese medicine at its source and learning directly from experienced practitioners. Outside the clinic, he volunteers with programs supporting underserved communities.',
      ],
      es: [
        'Ben está profundamente dedicado a la medicina china y aporta calidez y profundidad a su trabajo como acupunturista. Marcado por su propio proceso de sanación, se formó en acupuntura, medicina integrativa y los principios clásicos de la atención individualizada.',
        'Aprendió mandarín como parte de su compromiso de comprender la medicina china en su origen y aprender directamente de profesionales con experiencia. Fuera de la clínica, colabora como voluntario con comunidades desatendidas.',
      ],
      'zh-CN': [
        'Ben 全心投入中医，以温暖与深度对待每一次针灸治疗。受自身疗愈经历的启发，他潜心研习针灸、整合医学以及个人化治疗背后的经典理论。',
        '为了从源头理解中医、直接向资深医师学习，他学会了流利的中文。诊室之外，他也以志愿者身份服务资源匮乏的社区。',
      ],
    },
    education: {
      en: [
        'Doctorate in Acupuncture and Integrative Medicine (DAIM), Alhambra Medical University',
        'Master’s degree in Traditional Asian Medicine',
      ],
      es: [
        'Doctorado en Acupuntura y Medicina Integrativa (DAIM), Alhambra Medical University',
        'Maestría en Medicina Tradicional Asiática',
      ],
      'zh-CN': ['针灸与整合医学博士（DAIM），Alhambra Medical University', '传统亚洲医学硕士'],
    },
    languages: { en: 'English, Mandarin', es: 'Inglés, mandarín', 'zh-CN': '英语、普通话' },
    status: 'needs-owner-review',
  },
];
