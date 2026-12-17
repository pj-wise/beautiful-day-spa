import type { Enhancement } from './types';

/** Add-ons transcribed from the current massage page. Prices in USD. */
export const enhancements: Enhancement[] = [
  {
    id: 'deep-tissue',
    group: 'technique',
    price: 10,
    name: { en: 'Deep Tissue Pressure', es: 'Presión de tejido profundo', 'zh-CN': '深层组织力道' },
    description: {
      en: 'Deeper, more focused pressure applied where you need it most.',
      es: 'Presión más profunda y enfocada donde más la necesita.',
      'zh-CN': '在最需要的部位施以更深、更集中的力道。',
    },
    includes: {
      en: ['Increased pressure on targeted areas', 'Focused work on areas of tension', 'No change of oils or products'],
      es: [
        'Mayor presión en zonas específicas',
        'Trabajo enfocado en zonas de tensión',
        'Sin cambio de aceites ni productos',
      ],
      'zh-CN': ['针对部位加强力道', '集中处理紧绷部位', '不更换精油或产品'],
    },
    status: 'verified-source',
  },
  {
    id: 'hot-stone',
    group: 'technique',
    price: 20,
    name: { en: 'Hot Stone Therapy', es: 'Terapia con piedras calientes', 'zh-CN': '热石疗法' },
    description: {
      en: 'Smooth, heated basalt stones woven into your massage to warm and soften tight areas.',
      es: 'Piedras de basalto lisas y calientes integradas en su masaje para calentar y relajar zonas tensas.',
      'zh-CN': '将温热光滑的玄武岩融入按摩，温暖并舒缓紧绷部位。',
    },
    includes: {
      en: [
        'Heated basalt stones during your massage',
        'Gentle pressure on targeted areas',
        'Integrated into the flow of your session',
      ],
      es: [
        'Piedras de basalto calientes durante el masaje',
        'Presión suave en zonas específicas',
        'Integradas en el ritmo de su sesión',
      ],
      'zh-CN': ['按摩中使用温热玄武岩', '针对部位轻柔施压', '自然融入疗程节奏'],
    },
    note: {
      en: 'Included free with any service of $50 or more.',
      es: 'Incluida sin costo con cualquier servicio de $50 o más.',
      'zh-CN': '任何 $50 以上的服务均免费附赠。',
    },
    status: 'needs-owner-review',
  },
  {
    id: 'cbd-aromatherapy',
    group: 'therapeutic',
    price: 15,
    name: {
      en: 'CBD Jojoba & Coconut Oil + Aromatherapy',
      es: 'Aceite de CBD, jojoba y coco + aromaterapia',
      'zh-CN': 'CBD 荷荷巴椰子油 + 芳香疗法',
    },
    description: {
      en: 'A smooth blend of CBD, jojoba and coconut oils, lightly scented with lavender or eucalyptus.',
      es: 'Una mezcla suave de aceites de CBD, jojoba y coco, con un ligero aroma a lavanda o eucalipto.',
      'zh-CN': 'CBD、荷荷巴与椰子油的顺滑调和，带有淡淡的薰衣草或尤加利香气。',
    },
    includes: {
      en: ['Massage oil made with CBD, jojoba & coconut oils', 'Your choice of lavender or eucalyptus essential oil'],
      es: ['Aceite de masaje con CBD, jojoba y coco', 'A elegir: aceite esencial de lavanda o eucalipto'],
      'zh-CN': ['以 CBD、荷荷巴与椰子油调制的按摩油', '可选薰衣草或尤加利精油'],
    },
    status: 'verified-source',
  },
  {
    id: 'cbd-unscented',
    group: 'therapeutic',
    price: 10,
    name: {
      en: 'CBD Jojoba & Coconut Oil — Unscented',
      es: 'Aceite de CBD, jojoba y coco — sin aroma',
      'zh-CN': 'CBD 荷荷巴椰子油（无香）',
    },
    description: {
      en: 'Our fragrance-free CBD-infused blend of nourishing jojoba and coconut oils.',
      es: 'Nuestra mezcla sin fragancia de jojoba y coco con CBD.',
      'zh-CN': '无香型 CBD 荷荷巴椰子调和油。',
    },
    includes: {
      en: ['Massage oil made with CBD, jojoba & coconut oils', 'No added fragrance or essential oils'],
      es: ['Aceite de masaje con CBD, jojoba y coco', 'Sin fragancias ni aceites esenciales añadidos'],
      'zh-CN': ['以 CBD、荷荷巴与椰子油调制的按摩油', '不添加香料或精油'],
    },
    status: 'verified-source',
  },
  {
    id: 'jojoba-aromatherapy',
    group: 'therapeutic',
    price: 10,
    name: {
      en: 'Jojoba & Coconut Oil + Aromatherapy',
      es: 'Aceite de jojoba y coco + aromaterapia',
      'zh-CN': '荷荷巴椰子油 + 芳香疗法',
    },
    description: {
      en: 'A lightweight, hydrating oil blend with lavender or eucalyptus essential oil.',
      es: 'Una mezcla ligera e hidratante con aceite esencial de lavanda o eucalipto.',
      'zh-CN': '轻盈保湿的调和油，搭配薰衣草或尤加利精油。',
    },
    includes: {
      en: ['Massage oil made with jojoba & coconut oils', 'Your choice of lavender or eucalyptus essential oil'],
      es: ['Aceite de masaje con jojoba y coco', 'A elegir: aceite esencial de lavanda o eucalipto'],
      'zh-CN': ['荷荷巴与椰子油调制的按摩油', '可选薰衣草或尤加利精油'],
    },
    status: 'verified-source',
  },
  {
    id: 'jojoba-unscented',
    group: 'therapeutic',
    price: 5,
    name: { en: 'Jojoba & Coconut Oil', es: 'Aceite de jojoba y coco', 'zh-CN': '荷荷巴椰子油' },
    description: {
      en: 'A simple, unscented blend for a smooth, hydrating feel.',
      es: 'Una mezcla sencilla y sin aroma para una sensación suave e hidratante.',
      'zh-CN': '简单无香的调和油，顺滑保湿。',
    },
    includes: {
      en: ['Massage oil made with jojoba & coconut oils', 'No added fragrance or essential oils'],
      es: ['Aceite de masaje con jojoba y coco', 'Sin fragancias ni aceites esenciales añadidos'],
      'zh-CN': ['荷荷巴与椰子油调制的按摩油', '不添加香料或精油'],
    },
    status: 'verified-source',
  },
];
