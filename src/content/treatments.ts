import type { Localized, PriceOption, Treatment, TreatmentSlug } from './types';

/*
 * Treatment content. Prices, durations and booking rules are transcribed from the current
 * beautifuldayspa.com massage and acupuncture pages (December 2026) and must be confirmed by the
 * owner before launch. Longer sessions (90/120 min) are mentioned only as "subject to availability";
 * their prices are deliberately not published here. See docs/CONTENT_INVENTORY.md.
 */

const thirtyMinuteNote: Localized = {
  en: 'Offered when a therapist is available — cannot be booked in advance.',
  es: 'Disponible según disponibilidad del terapeuta; no se puede reservar con anticipación.',
  'zh-CN': '视按摩师空档提供，不接受预约。',
};

const sixtyMinute = (
  id: string,
  cash: number,
  other: number,
  booking: PriceOption['booking'] = 'online',
): PriceOption => ({
  id,
  durationMin: 60,
  cash,
  other,
  booking,
  status: 'verified-source',
});

const thirtyMinute = (id: string, cash: number, other: number): PriceOption => ({
  id,
  durationMin: 30,
  cash,
  other,
  booking: 'availability-only',
  note: thirtyMinuteNote,
  status: 'verified-source',
});

const roomNote: Localized = {
  en: 'Private room or a fully separated, curtained private space.',
  es: 'Sala privada o espacio privado completamente separado con cortinas.',
  'zh-CN': '独立房间，或以帘幕完全隔开的私密空间。',
};

const pressureNote: Localized = {
  en: 'Rates include light or medium pressure. Strong / deep tissue pressure is a $10 enhancement.',
  es: 'Las tarifas incluyen presión ligera o media. La presión fuerte / de tejido profundo es una mejora de $10.',
  'zh-CN': '价格含轻度或中度力道；强力 / 深层组织力道加收 $10。',
};

const extendNote: Localized = {
  en: 'Sixty-minute sessions may be extended to 90 minutes or two hours, subject to availability — ask when you book.',
  es: 'Las sesiones de 60 minutos pueden extenderse a 90 minutos o dos horas, según disponibilidad; pregunte al reservar.',
  'zh-CN': '60 分钟疗程可视空档延长至 90 分钟或 2 小时，预约时请咨询。',
};

export const treatments: Treatment[] = [
  {
    slug: 'signature-massage',
    category: 'relaxation',
    name: { en: 'Signature Massage', es: 'Masaje Signature', 'zh-CN': '招牌按摩' },
    tagline: {
      en: 'Our most-loved hour, shaped around you.',
      es: 'Nuestra hora favorita, a su medida.',
      'zh-CN': '最受欢迎的一小时，为您量身调整。',
    },
    summary: {
      en: 'Compression and Swedish technique combined into a full sixty minutes — with warm hot stones included.',
      es: 'Técnica de compresión y masaje sueco en sesenta minutos completos, con piedras calientes incluidas.',
      'zh-CN': '结合按压与瑞典式手法的完整 60 分钟，并免费加入热石。',
    },
    body: {
      en: [
        'The Signature Massage is what most of our guests come back for. Your therapist blends rhythmic compression with flowing Swedish strokes to work through tight, knotted areas without rushing the rest of the body.',
        'At check-in you choose the pressure you like and the areas where you want extra time. Warm basalt stones are added at no charge to help stiff muscles soften further.',
      ],
      es: [
        'El Masaje Signature es el que más eligen nuestros clientes habituales. Su terapeuta combina compresión rítmica con movimientos suecos fluidos para trabajar las zonas tensas sin descuidar el resto del cuerpo.',
        'Al registrarse, usted elige la presión que prefiere y las zonas donde desea más tiempo. Se añaden piedras de basalto calientes sin costo para ayudar a relajar los músculos rígidos.',
      ],
      'zh-CN': [
        '招牌按摩是老顾客最常回来选择的项目。按摩师将有节奏的按压与流畅的瑞典式推抚结合，针对紧绷、打结的部位细致处理，同时兼顾全身。',
        '登记时，您可以选择喜欢的力道和希望重点加强的部位。我们还会免费加入温热的玄武岩热石，帮助僵硬的肌肉进一步放松。',
      ],
    },
    ritual: {
      en: [
        'Choose your pressure and focus areas at check-in',
        'Full-body compression and Swedish work',
        'Warm stones to soften stubborn tension',
        'A true sixty minutes on the table',
      ],
      es: [
        'Elija presión y zonas de enfoque al registrarse',
        'Trabajo de compresión y sueco en todo el cuerpo',
        'Piedras calientes para aflojar la tensión persistente',
        'Sesenta minutos reales en la camilla',
      ],
      'zh-CN': ['登记时选择力道与重点部位', '全身按压与瑞典式手法', '热石舒缓顽固的紧绷', '实打实的 60 分钟疗程'],
    },
    notes: {
      en: [roomNote.en, pressureNote.en, extendNote.en],
      es: [roomNote.es, pressureNote.es, extendNote.es],
      'zh-CN': [roomNote['zh-CN'], pressureNote['zh-CN'], extendNote['zh-CN']],
    },
    prices: [sixtyMinute('signature-60', 55, 60), thirtyMinute('signature-30', 40, 45)],
    booking: { mode: 'online' },
    art: 'blossom',
    related: ['swedish-massage', 'deep-tissue-massage', 'foot-reflexology'],
    seo: {
      title: {
        en: 'Signature Massage in Pasadena — Full 60 Minutes from $55',
        es: 'Masaje Signature en Pasadena — 60 minutos completos desde $55',
        'zh-CN': '帕萨迪纳招牌按摩 — 完整 60 分钟，$55 起',
      },
      description: {
        en: 'Compression and Swedish massage with complimentary hot stones at A Beautiful Day Spa, Pasadena. Customizable pressure, a true 60-minute session.',
        es: 'Masaje de compresión y sueco con piedras calientes de cortesía en A Beautiful Day Spa, Pasadena. Presión a su medida y una sesión real de 60 minutos.',
        'zh-CN': 'A Beautiful Day Spa（帕萨迪纳）招牌按摩：按压结合瑞典式手法，免费热石，力道可调，完整 60 分钟。',
      },
    },
    reviewNotes: ['Confirm hot stone is still included free with the 60-minute Signature/Swedish massage.'],
  },
  {
    slug: 'swedish-massage',
    category: 'relaxation',
    name: { en: 'Swedish Massage', es: 'Masaje Sueco', 'zh-CN': '瑞典式按摩' },
    tagline: {
      en: 'Long, unhurried strokes. Nothing else to do.',
      es: 'Movimientos largos y pausados. Nada más que hacer.',
      'zh-CN': '舒缓绵长的推抚，什么都不必想。',
    },
    summary: {
      en: 'A relaxing, oil-based full-body massage with long gliding strokes — the gentlest way to spend an hour with us.',
      es: 'Un masaje relajante de cuerpo completo con aceite y movimientos largos y deslizantes.',
      'zh-CN': '以精油进行的全身放松按摩，长而顺滑的推抚手法，最温和的一小时。',
    },
    body: {
      en: [
        'Swedish massage is the classic relaxation massage: long, gliding strokes with oil, kneading and gentle circular movements that move steadily across the whole body.',
        'Choose it when you want to unwind rather than work on a specific knot. You can still ask your therapist to spend a little longer on your shoulders, back or legs.',
      ],
      es: [
        'El masaje sueco es el masaje de relajación clásico: movimientos largos y deslizantes con aceite, amasamiento y suaves movimientos circulares por todo el cuerpo.',
        'Elíjalo cuando quiera relajarse más que trabajar un nudo específico. Aun así, puede pedir a su terapeuta más tiempo en hombros, espalda o piernas.',
      ],
      'zh-CN': [
        '瑞典式按摩是经典的放松按摩：配合精油的长推、揉捏与轻柔画圈，均匀地照顾全身。',
        '想要彻底放松、而不是专门处理某个结节时，就选它。您仍可请按摩师在肩、背或腿部多停留一会儿。',
      ],
    },
    ritual: {
      en: [
        'Tell us your preferred pressure',
        'Warm oil and long, flowing strokes',
        'Kneading and gentle circular work',
        'Quiet time to rest at the end',
      ],
      es: [
        'Indíquenos su presión preferida',
        'Aceite tibio y movimientos largos y fluidos',
        'Amasamiento y suaves movimientos circulares',
        'Un momento de calma al final',
      ],
      'zh-CN': ['告诉我们您喜欢的力道', '温热精油与流畅长推', '揉捏与轻柔画圈', '结束时静静休息片刻'],
    },
    notes: {
      en: [roomNote.en, pressureNote.en, extendNote.en],
      es: [roomNote.es, pressureNote.es, extendNote.es],
      'zh-CN': [roomNote['zh-CN'], pressureNote['zh-CN'], extendNote['zh-CN']],
    },
    prices: [sixtyMinute('swedish-60', 55, 60), thirtyMinute('swedish-30', 40, 45)],
    booking: { mode: 'online' },
    art: 'garden',
    related: ['signature-massage', 'couples-massage', 'prenatal-massage'],
    seo: {
      title: {
        en: 'Swedish Massage in Pasadena — Relaxing 60-Minute Sessions',
        es: 'Masaje sueco en Pasadena — Sesiones relajantes de 60 minutos',
        'zh-CN': '帕萨迪纳瑞典式按摩 — 60 分钟放松疗程',
      },
      description: {
        en: 'Book a relaxing Swedish massage at A Beautiful Day Spa on Colorado Blvd, Pasadena. Full 60-minute sessions from $55 cash.',
        es: 'Reserve un masaje sueco relajante en A Beautiful Day Spa, Colorado Blvd, Pasadena. Sesiones completas de 60 minutos desde $55 en efectivo.',
        'zh-CN': '在帕萨迪纳 Colorado Blvd 的 A Beautiful Day Spa 预约瑞典式放松按摩，完整 60 分钟，现金 $55 起。',
      },
    },
  },
  {
    slug: 'deep-tissue-massage',
    category: 'therapeutic',
    name: { en: 'Deep Tissue Massage', es: 'Masaje de Tejido Profundo', 'zh-CN': '深层组织按摩' },
    tagline: {
      en: 'Firmer, focused pressure where you hold tension.',
      es: 'Presión más firme y enfocada donde guarda la tensión.',
      'zh-CN': '在紧绷之处，施以更深、更集中的力道。',
    },
    summary: {
      en: 'Deep tissue is a pressure upgrade to our Signature or Swedish massage: slower, deeper work concentrated on the areas you choose.',
      es: 'El tejido profundo es una mejora de presión para nuestro masaje Signature o Sueco: trabajo más lento y profundo en las zonas que usted elija.',
      'zh-CN': '深层组织是招牌或瑞典式按摩的力道升级：在您指定的部位，进行更慢、更深的处理。',
    },
    body: {
      en: [
        'Rather than a separate menu item, deep tissue at A Beautiful Day Spa is a $10 enhancement you add to a Signature or Swedish massage. Your therapist applies deeper, more focused pressure to specific areas of muscle tightness.',
        'The oils and products stay the same — only the pressure changes. Let your therapist know during the session if anything feels too intense; good deep work should never feel like something you have to endure.',
      ],
      es: [
        'En lugar de un servicio aparte, el tejido profundo en A Beautiful Day Spa es una mejora de $10 que se añade a un masaje Signature o Sueco. Su terapeuta aplica una presión más profunda y enfocada en zonas específicas de tensión muscular.',
        'Los aceites y productos no cambian; solo cambia la presión. Avise a su terapeuta si algo se siente demasiado intenso: un buen trabajo profundo nunca debe sentirse como algo que hay que aguantar.',
      ],
      'zh-CN': [
        '在 A Beautiful Day Spa，深层组织并非单独的项目，而是可加在招牌或瑞典式按摩上的 $10 升级。按摩师会在肌肉紧绷的特定部位施以更深、更集中的力道。',
        '使用的精油和产品不变，只改变力道。若感觉过于强烈，请随时告诉按摩师——好的深层按摩不应该让人硬撑。',
      ],
    },
    ritual: {
      en: [
        'Book a Signature or Swedish massage',
        'Request strong / deep tissue pressure at check-in',
        'Name up to the areas that need the most attention',
        'Speak up anytime to adjust the pressure',
      ],
      es: [
        'Reserve un masaje Signature o Sueco',
        'Pida presión fuerte / de tejido profundo al registrarse',
        'Indique las zonas que más atención necesitan',
        'Avise en cualquier momento para ajustar la presión',
      ],
      'zh-CN': ['预约招牌或瑞典式按摩', '登记时选择强力 / 深层组织力道', '说明最需要处理的部位', '随时可要求调整力道'],
    },
    notes: {
      en: [
        'Increased pressure applied to targeted areas.',
        'No oils or products are changed for this upgrade.',
        'Available with 60-minute and 30-minute Signature or Swedish sessions.',
      ],
      es: [
        'Mayor presión aplicada en zonas específicas.',
        'No se cambian aceites ni productos con esta mejora.',
        'Disponible con sesiones Signature o Sueco de 60 y 30 minutos.',
      ],
      'zh-CN': ['在特定部位加强力道。', '此升级不更换精油或产品。', '适用于 60 分钟与 30 分钟的招牌或瑞典式疗程。'],
    },
    prices: [],
    priceNote: {
      en: 'Signature or Swedish massage rate + $10 deep tissue pressure.',
      es: 'Tarifa del masaje Signature o Sueco + $10 por presión de tejido profundo.',
      'zh-CN': '招牌或瑞典式按摩价格 + $10 深层组织力道。',
    },
    booking: {
      mode: 'online',
      note: {
        en: 'Book a Signature or Swedish massage, then request deep tissue pressure at check-in.',
        es: 'Reserve un masaje Signature o Sueco y pida presión de tejido profundo al registrarse.',
        'zh-CN': '请预约招牌或瑞典式按摩，并在登记时选择深层组织力道。',
      },
    },
    art: 'stones',
    related: ['signature-massage', 'tui-na-massage', 'acupuncture'],
    seo: {
      title: {
        en: 'Deep Tissue Massage in Pasadena — Focused Pressure, Fair Prices',
        es: 'Masaje de tejido profundo en Pasadena — Presión enfocada a precio justo',
        'zh-CN': '帕萨迪纳深层组织按摩 — 集中力道，价格实在',
      },
      description: {
        en: 'Add deep tissue pressure to a full 60-minute Signature or Swedish massage at A Beautiful Day Spa, Pasadena — a $10 enhancement.',
        es: 'Añada presión de tejido profundo a un masaje Signature o Sueco de 60 minutos en A Beautiful Day Spa, Pasadena, por $10.',
        'zh-CN': '在 A Beautiful Day Spa（帕萨迪纳）的 60 分钟招牌或瑞典式按摩中加选深层组织力道，仅需 $10。',
      },
    },
  },
  {
    slug: 'shiatsu-massage',
    category: 'traditional',
    name: { en: 'Shiatsu Massage', es: 'Masaje Shiatsu', 'zh-CN': '指压按摩（Shiatsu）' },
    tagline: {
      en: 'A Japanese technique, given entirely by thumb.',
      es: 'Una técnica japonesa, realizada solo con los pulgares.',
      'zh-CN': '源自日本的手法，全程以拇指施压。',
    },
    summary: {
      en: 'Shiatsu is a Japanese bodywork style built on steady, rhythmic pressure. Here, the entire session is performed with the thumbs.',
      es: 'El shiatsu es una técnica corporal japonesa basada en una presión rítmica y constante. Aquí, toda la sesión se realiza con los pulgares.',
      'zh-CN': '指压（Shiatsu）是一种以稳定、有节奏的按压为核心的日本手法。本店的指压疗程全程以拇指进行。',
    },
    body: {
      en: [
        'Shiatsu comes from Japan and works through deliberate, sustained pressure rather than gliding strokes. At A Beautiful Day Spa, your therapist performs the entire massage with the thumbs.',
        'Because thumb pressure is precise and concentrated, Shiatsu is best enjoyed at a light or medium pressure level. Sessions are booked by phone so we can match you with an available therapist.',
      ],
      es: [
        'El shiatsu proviene de Japón y trabaja con presión deliberada y sostenida, en lugar de movimientos deslizantes. En A Beautiful Day Spa, su terapeuta realiza todo el masaje con los pulgares.',
        'Como la presión del pulgar es precisa y concentrada, el shiatsu se disfruta mejor con presión ligera o media. Las sesiones se reservan por teléfono para asignarle un terapeuta disponible.',
      ],
      'zh-CN': [
        '指压起源于日本，以有意识、持续的按压代替推抚。在 A Beautiful Day Spa，按摩师全程以拇指完成按摩。',
        '由于拇指按压精准而集中，指压最适合轻度或中度力道。此疗程需致电预约，以便为您安排有空的按摩师。',
      ],
    },
    ritual: {
      en: [
        'Call us to arrange your session',
        'Choose light or medium pressure',
        'Sustained thumb pressure, head to toe',
        'Rest a moment before you rise',
      ],
      es: [
        'Llámenos para coordinar su sesión',
        'Elija presión ligera o media',
        'Presión sostenida con el pulgar, de pies a cabeza',
        'Descanse un momento antes de levantarse',
      ],
      'zh-CN': ['致电安排疗程', '选择轻度或中度力道', '从头到脚的拇指持续按压', '起身前稍作休息'],
    },
    notes: {
      en: [
        roomNote.en,
        'Performed with the thumbs only; best at light or medium pressure.',
        'Please call to book this massage.',
      ],
      es: [
        roomNote.es,
        'Se realiza solo con los pulgares; ideal con presión ligera o media.',
        'Llame para reservar este masaje.',
      ],
      'zh-CN': [roomNote['zh-CN'], '全程仅用拇指；建议轻度或中度力道。', '此项目请致电预约。'],
    },
    prices: [sixtyMinute('shiatsu-60', 105, 110, 'call')],
    booking: { mode: 'call' },
    art: 'ink',
    related: ['tui-na-massage', 'signature-massage', 'acupuncture'],
    seo: {
      title: {
        en: 'Shiatsu Massage in Pasadena — Thumb-Pressure Bodywork',
        es: 'Masaje shiatsu en Pasadena — Trabajo corporal con presión del pulgar',
        'zh-CN': '帕萨迪纳指压按摩 — 拇指按压疗法',
      },
      description: {
        en: 'Japanese Shiatsu massage performed entirely by thumb at A Beautiful Day Spa, Pasadena. 60 minutes, $105 cash. Call (626) 578-9999 to book.',
        es: 'Masaje shiatsu japonés realizado con los pulgares en A Beautiful Day Spa, Pasadena. 60 minutos, $105 en efectivo. Llame al (626) 578-9999.',
        'zh-CN':
          'A Beautiful Day Spa（帕萨迪纳）日式指压按摩，全程拇指施压。60 分钟，现金 $105。请致电 (626) 578-9999 预约。',
      },
    },
  },
  {
    slug: 'tui-na-massage',
    category: 'traditional',
    name: { en: 'Tui Na Massage', es: 'Masaje Tui Na', 'zh-CN': '推拿' },
    tagline: {
      en: 'Traditional Chinese hand technique.',
      es: 'Técnica manual tradicional china.',
      'zh-CN': '传统中式手法推拿。',
    },
    summary: {
      en: 'Tui Na is a traditional Chinese massage practice. Ours is performed mostly with the hands and some thumb work.',
      es: 'El Tui Na es una práctica tradicional china de masaje. El nuestro se realiza principalmente con las manos y algo de trabajo con los pulgares.',
      'zh-CN': '推拿是中国传统按摩疗法。本店推拿主要以手掌施作，辅以部分拇指手法。',
    },
    body: {
      en: [
        'Tui Na (推拿) is part of traditional Chinese medicine’s hands-on practice. Our therapists, trained by George Shi, L.Ac., perform the session mostly with the hands, adding some thumb work along the way.',
        'Tui Na is best enjoyed at a light or medium pressure level. Please call to book so we can confirm an available therapist.',
      ],
      es: [
        'El Tui Na (推拿) forma parte de la práctica manual de la medicina tradicional china. Nuestros terapeutas, formados por George Shi, L.Ac., realizan la sesión principalmente con las manos, con algo de trabajo con los pulgares.',
        'El Tui Na se disfruta mejor con presión ligera o media. Llame para reservar y así confirmar un terapeuta disponible.',
      ],
      'zh-CN': [
        '推拿是中医传统的手法疗法之一。本店按摩师均由施建民（George Shi）针灸师亲自培训，疗程主要以手掌施作，并辅以部分拇指手法。',
        '推拿最适合轻度或中度力道。请致电预约，以便确认有空的按摩师。',
      ],
    },
    ritual: {
      en: [
        'Call us to arrange your session',
        'Choose light or medium pressure',
        'Hand-led work with some thumb technique',
        'Unhurried time to recover',
      ],
      es: [
        'Llámenos para coordinar su sesión',
        'Elija presión ligera o media',
        'Trabajo manual con algo de técnica de pulgar',
        'Tiempo tranquilo para recuperarse',
      ],
      'zh-CN': ['致电安排疗程', '选择轻度或中度力道', '以手掌为主、辅以拇指的手法', '从容休息片刻'],
    },
    notes: {
      en: [
        roomNote.en,
        'Performed mostly with the hands and some thumbs; best at light or medium pressure.',
        'Please call to book this massage.',
      ],
      es: [
        roomNote.es,
        'Se realiza principalmente con las manos y algo con los pulgares; ideal con presión ligera o media.',
        'Llame para reservar este masaje.',
      ],
      'zh-CN': [roomNote['zh-CN'], '主要以手掌、辅以拇指施作；建议轻度或中度力道。', '此项目请致电预约。'],
    },
    prices: [sixtyMinute('tuina-60', 75, 80, 'call')],
    booking: { mode: 'call' },
    art: 'ink',
    related: ['shiatsu-massage', 'acupuncture', 'deep-tissue-massage'],
    seo: {
      title: {
        en: 'Tui Na Massage in Pasadena — Traditional Chinese Massage',
        es: 'Masaje Tui Na en Pasadena — Masaje tradicional chino',
        'zh-CN': '帕萨迪纳推拿 — 中国传统按摩',
      },
      description: {
        en: 'Traditional Chinese Tui Na massage at A Beautiful Day Spa, Pasadena. 60 minutes, $75 cash. Therapists trained by George Shi, L.Ac. Call to book.',
        es: 'Masaje tradicional chino Tui Na en A Beautiful Day Spa, Pasadena. 60 minutos, $75 en efectivo. Terapeutas formados por George Shi, L.Ac.',
        'zh-CN': 'A Beautiful Day Spa（帕萨迪纳）中式推拿，60 分钟，现金 $75。按摩师由施建民针灸师培训。请致电预约。',
      },
    },
    reviewNotes: [
      'Booker currently lists Tui Na as bookable online; the website says “please call to book.” Confirm which applies.',
    ],
  },
  {
    slug: 'foot-reflexology',
    category: 'relaxation',
    name: { en: 'Foot Reflexology', es: 'Reflexología Podal', 'zh-CN': '足部反射疗法' },
    tagline: {
      en: 'Fully clothed, deeply restful.',
      es: 'Con ropa, profundamente reparador.',
      'zh-CN': '无需更衣，深度放松。',
    },
    summary: {
      en: 'A clothed, head-to-toe foot massage: shoulders, face and arms, then an extensive thirty minutes on the feet, finishing with back and legs.',
      es: 'Un masaje con ropa de pies a cabeza: hombros, rostro y brazos, luego treinta minutos completos en los pies, terminando con espalda y piernas.',
      'zh-CN': '无需更衣的全身足疗：先按肩、面部与手臂，再以完整 30 分钟专注足部，最后放松背部与腿部。',
    },
    body: {
      en: [
        'Foot massage — often called reflexology — is the perfect choice when you want a comprehensive massage without undressing. Your therapist begins with your shoulders, then your face and arms, before an extensive thirty-minute foot massage.',
        'The session ends with some back and leg work. Prefer to spend the whole time on your feet? Just ask — you may request the entire massage be focused there.',
      ],
      es: [
        'El masaje de pies, a menudo llamado reflexología, es ideal si desea un masaje completo sin desvestirse. Su terapeuta comienza por los hombros, luego el rostro y los brazos, antes de un masaje de pies de treinta minutos.',
        'La sesión termina con algo de trabajo en espalda y piernas. ¿Prefiere dedicar todo el tiempo a los pies? Solo pídalo.',
      ],
      'zh-CN': [
        '足部按摩（常称足部反射疗法）适合想要完整按摩又不想更衣的您。按摩师会先按摩肩部，再到面部与手臂，接着进行整整 30 分钟的足部按摩。',
        '疗程最后会放松背部与腿部。若您希望全程专注足部，只需告诉我们即可。',
      ],
    },
    ritual: {
      en: [
        'Stay comfortably clothed',
        'Shoulders, face and arms',
        'An extensive thirty minutes on the feet',
        'Back and legs to finish',
      ],
      es: [
        'Permanezca cómodamente vestido',
        'Hombros, rostro y brazos',
        'Treinta minutos completos en los pies',
        'Espalda y piernas para terminar',
      ],
      'zh-CN': ['穿着舒适的衣服即可', '肩部、面部与手臂', '整整 30 分钟足部按摩', '最后放松背部与腿部'],
    },
    notes: {
      en: [
        roomNote.en,
        'You remain clothed for this massage.',
        'You may request the entire session be spent on the feet.',
      ],
      es: [roomNote.es, 'Este masaje se realiza con ropa.', 'Puede pedir que toda la sesión se dedique a los pies.'],
      'zh-CN': [roomNote['zh-CN'], '此项目无需更衣。', '可要求全程专注足部。'],
    },
    prices: [sixtyMinute('reflexology-60', 55, 60), thirtyMinute('reflexology-30', 40, 45)],
    booking: { mode: 'online' },
    art: 'stones',
    related: ['signature-massage', 'swedish-massage', 'couples-massage'],
    seo: {
      title: {
        en: 'Foot Reflexology in Pasadena — 60-Minute Foot Massage',
        es: 'Reflexología podal en Pasadena — Masaje de pies de 60 minutos',
        'zh-CN': '帕萨迪纳足部反射疗法 — 60 分钟足疗',
      },
      description: {
        en: 'A clothed foot reflexology massage at A Beautiful Day Spa, Pasadena: shoulders, face, arms and 30 dedicated minutes on the feet. From $55 cash.',
        es: 'Reflexología podal con ropa en A Beautiful Day Spa, Pasadena: hombros, rostro, brazos y 30 minutos dedicados a los pies. Desde $55 en efectivo.',
        'zh-CN':
          'A Beautiful Day Spa（帕萨迪纳）无需更衣的足部反射疗法：肩、面、手臂，外加 30 分钟足部按摩。现金 $55 起。',
      },
    },
  },
  {
    slug: 'prenatal-massage',
    category: 'therapeutic',
    name: { en: 'Prenatal Massage', es: 'Masaje Prenatal', 'zh-CN': '孕期按摩' },
    tagline: {
      en: 'Side-lying comfort for the months ahead.',
      es: 'Comodidad de lado para los meses que vienen.',
      'zh-CN': '侧卧支撑，舒适陪伴孕期时光。',
    },
    summary: {
      en: 'A gentle massage given side-lying, supported by cushions and pillows, for guests more than three months into pregnancy.',
      es: 'Un masaje suave de lado, con apoyo de cojines y almohadas, para clientas con más de tres meses de embarazo.',
      'zh-CN': '为怀孕满三个月以上的顾客提供的侧卧式温和按摩，以靠垫和枕头全程支撑。',
    },
    body: {
      en: [
        'Our prenatal massage is given with you resting on your side, supported throughout by cushions and pillows. Your therapist adapts positioning and pressure for comfort at every stage of the session.',
        'All of our massage therapists are trained by owner George Shi, L.Ac. We welcome guests who are more than three months into pregnancy. If you have any pregnancy complications, please check with your healthcare provider before booking.',
      ],
      es: [
        'Nuestro masaje prenatal se realiza con usted recostada de lado, con apoyo de cojines y almohadas durante toda la sesión. Su terapeuta adapta la posición y la presión para su comodidad.',
        'Todos nuestros terapeutas son formados por el propietario George Shi, L.Ac. Atendemos a clientas con más de tres meses de embarazo. Si tiene alguna complicación, consulte a su proveedor de salud antes de reservar.',
      ],
      'zh-CN': [
        '孕期按摩采用侧卧姿势，全程以靠垫与枕头支撑。按摩师会随时调整姿势与力道，确保您舒适。',
        '本店所有按摩师均由店主施建民（George Shi）针灸师培训。我们接待怀孕满三个月以上的顾客。如有任何妊娠并发症，请在预约前咨询您的医疗保健人员。',
      ],
    },
    ritual: {
      en: [
        'Settle in on your side with full cushion support',
        'Gentle pressure, adapted as you need',
        'Attention to back, hips, shoulders and legs',
        'Take your time getting up',
      ],
      es: [
        'Acomódese de lado con apoyo completo de cojines',
        'Presión suave, adaptada a sus necesidades',
        'Atención a espalda, caderas, hombros y piernas',
        'Levántese con calma',
      ],
      'zh-CN': ['以靠垫全面支撑的侧卧姿势', '温和力道，随需调整', '照顾背部、髋部、肩部与腿部', '慢慢起身，不必着急'],
    },
    notes: {
      en: [
        roomNote.en,
        'Available to guests more than three months into pregnancy.',
        'Please consult your healthcare provider first if your pregnancy has any complications.',
      ],
      es: [
        roomNote.es,
        'Disponible para clientas con más de tres meses de embarazo.',
        'Si su embarazo tiene alguna complicación, consulte primero a su proveedor de salud.',
      ],
      'zh-CN': [roomNote['zh-CN'], '适用于怀孕满三个月以上的顾客。', '如妊娠有任何并发症，请先咨询您的医疗保健人员。'],
    },
    prices: [sixtyMinute('prenatal-60', 65, 70)],
    booking: { mode: 'online' },
    art: 'blossom',
    related: ['swedish-massage', 'foot-reflexology', 'signature-massage'],
    seo: {
      title: {
        en: 'Prenatal Massage in Pasadena — Side-Lying, Fully Supported',
        es: 'Masaje prenatal en Pasadena — De lado y con apoyo completo',
        'zh-CN': '帕萨迪纳孕期按摩 — 侧卧式，全程支撑',
      },
      description: {
        en: 'Gentle 60-minute prenatal massage at A Beautiful Day Spa, Pasadena, for guests more than three months pregnant. Side-lying with cushions. $65 cash.',
        es: 'Masaje prenatal suave de 60 minutos en A Beautiful Day Spa, Pasadena, para clientas con más de tres meses de embarazo. $65 en efectivo.',
        'zh-CN':
          'A Beautiful Day Spa（帕萨迪纳）60 分钟温和孕期按摩，适合怀孕满三个月以上的顾客，侧卧并以靠垫支撑。现金 $65。',
      },
    },
    reviewNotes: [
      'Current site claims therapists avoid “pressure points that are harmful to the baby” and references “363 pressure points.” These pregnancy-safety claims were NOT republished — practitioner and compliance review required before any such claim is used.',
    ],
  },
  {
    slug: 'couples-massage',
    category: 'couples',
    name: { en: 'Couples Massage', es: 'Masaje en Pareja', 'zh-CN': '双人按摩' },
    tagline: {
      en: 'A little time, together.',
      es: 'Un poco de tiempo, juntos.',
      'zh-CN': '一点时光，与你共享。',
    },
    summary: {
      en: 'Two massages, side by side, in our couples room — each with its own therapist and pressure.',
      es: 'Dos masajes, uno al lado del otro, en nuestra sala para parejas, cada uno con su propio terapeuta y presión.',
      'zh-CN': '在双人房中并排享受两份按摩，各有专属按摩师，力道各自调整。',
    },
    body: {
      en: [
        'Our couples room has two massage tables side by side in a softly lit, private space — the same room you’ll see in the photograph on this page.',
        'Each guest has their own therapist and chooses their own pressure and focus areas, so one of you can drift off with a gentle Signature massage while the other asks for firmer work.',
        'Couples sessions are listed in our online booking system. Because both therapists need to be free at the same time, availability can be limited — call or text us if you don’t see the time you want.',
      ],
      es: [
        'Nuestra sala para parejas tiene dos camillas una al lado de la otra en un espacio privado con luz suave: la misma sala que aparece en la fotografía de esta página.',
        'Cada persona tiene su propio terapeuta y elige su presión y zonas de enfoque, así uno puede relajarse con un masaje Signature suave mientras el otro pide un trabajo más firme.',
        'Las sesiones para parejas están en nuestro sistema de reservas en línea. Como ambos terapeutas deben estar libres a la vez, la disponibilidad puede ser limitada: llámenos o envíenos un mensaje si no ve el horario que desea.',
      ],
      'zh-CN': [
        '双人房内并排摆放两张按摩床，灯光柔和、空间私密——正是本页照片中的房间。',
        '两位顾客各有专属按摩师，分别选择力道和重点部位：一位可以在温和的招牌按摩中安然入睡，另一位则可要求更强的力道。',
        '双人疗程可在线预约。由于需要两位按摩师同时有空，时段可能有限；如找不到合适的时间，欢迎来电或发短信。',
      ],
    },
    ritual: {
      en: [
        'Arrive together and choose your pressures',
        'Two tables, two therapists, one quiet room',
        'Each massage tailored separately',
        'Leave lighter, together',
      ],
      es: [
        'Lleguen juntos y elijan su presión',
        'Dos camillas, dos terapeutas, una sala tranquila',
        'Cada masaje adaptado por separado',
        'Salgan más ligeros, juntos',
      ],
      'zh-CN': ['一同抵达，各自选择力道', '两张床、两位按摩师、一间安静的房', '每份按摩分别量身调整', '一起轻松离开'],
    },
    notes: {
      en: [
        'Two therapists work at the same time, so availability may be limited.',
        'Current couples pricing is shown in the online booking system at checkout.',
      ],
      es: [
        'Dos terapeutas trabajan al mismo tiempo, por lo que la disponibilidad puede ser limitada.',
        'Los precios actuales para parejas se muestran en el sistema de reservas en línea.',
      ],
      'zh-CN': ['需两位按摩师同时服务，时段可能有限。', '双人疗程现行价格请见在线预约系统。'],
    },
    prices: [],
    priceNote: {
      en: 'See current couples pricing in our online booking system, or call us.',
      es: 'Consulte los precios actuales para parejas en nuestro sistema de reservas en línea o llámenos.',
      'zh-CN': '双人疗程现行价格请见在线预约系统，或致电咨询。',
    },
    booking: { mode: 'online' },
    art: 'couples-room',
    related: ['signature-massage', 'swedish-massage', 'foot-reflexology'],
    seo: {
      title: {
        en: 'Couples Massage in Pasadena — A Private Room for Two',
        es: 'Masaje en pareja en Pasadena — Una sala privada para dos',
        'zh-CN': '帕萨迪纳双人按摩 — 两人专属私密房间',
      },
      description: {
        en: 'Share a side-by-side massage in the private couples room at A Beautiful Day Spa, 965 E Colorado Blvd, Pasadena. Book online or call (626) 578-9999.',
        es: 'Disfruten un masaje lado a lado en la sala privada para parejas de A Beautiful Day Spa, 965 E Colorado Blvd, Pasadena.',
        'zh-CN':
          '在 A Beautiful Day Spa（帕萨迪纳 965 E Colorado Blvd）的私密双人房并排享受按摩。可在线预约或致电 (626) 578-9999。',
      },
    },
    reviewNotes: [
      'Booker lists couples prices (e.g. 60 min $120). Brief requires owner verification before couples prices are published; set prices here once approved.',
    ],
  },
  {
    slug: 'acupuncture',
    category: 'acupuncture',
    name: { en: 'Acupuncture', es: 'Acupuntura', 'zh-CN': '针灸' },
    tagline: {
      en: 'Individual care, grounded in Chinese medicine.',
      es: 'Atención individual, basada en la medicina china.',
      'zh-CN': '以中医为本的个人化调理。',
    },
    summary: {
      en: 'Sessions of roughly 45 minutes to an hour with George Shi, L.Ac., or Benjamin Leventer, DAIM, L.Ac., beginning with a complimentary assessment.',
      es: 'Sesiones de aproximadamente 45 minutos a una hora con George Shi, L.Ac., o Benjamin Leventer, DAIM, L.Ac., que comienzan con una evaluación sin costo.',
      'zh-CN':
        '由施建民（George Shi, L.Ac.）或 Benjamin Leventer（DAIM, L.Ac.）主理，每次约 45 分钟至 1 小时，并含免费初诊评估。',
    },
    body: {
      en: [
        'Each acupuncture session begins with an assessment. Your acupuncturist checks physical signs such as your pulse and talks with you about your symptoms and lifestyle, then builds a treatment around what they find.',
        'Treatment centres on fine, sterile, single-use acupuncture needles and may include hands-on techniques. Depending on your needs, George may suggest a personalized herbal formula — always optional, and only prepared with your approval.',
      ],
      es: [
        'Cada sesión de acupuntura comienza con una evaluación. Su acupunturista revisa signos físicos como el pulso y conversa con usted sobre sus síntomas y estilo de vida, y luego diseña el tratamiento.',
        'El tratamiento se centra en agujas finas, estériles y de un solo uso, y puede incluir técnicas manuales. Según sus necesidades, George puede sugerir una fórmula herbal personalizada, siempre opcional y solo con su aprobación.',
      ],
      'zh-CN': [
        '每次针灸都从评估开始：针灸师会诊脉等，并与您沟通症状与生活习惯，再据此制定治疗方案。',
        '治疗以纤细、无菌、一次性的针灸针为主，并可能配合手法。视个人情况，施医师可能建议个人化草本方剂——完全自愿，须经您同意方会配制。',
      ],
    },
    ritual: {
      en: [
        'Complimentary assessment: pulse, symptoms, lifestyle',
        'A treatment plan made for you',
        'Fine, sterile, single-use needles',
        'Optional herbal guidance, only with your approval',
      ],
      es: [
        'Evaluación sin costo: pulso, síntomas, estilo de vida',
        'Un plan de tratamiento hecho para usted',
        'Agujas finas, estériles y de un solo uso',
        'Orientación herbal opcional, solo con su aprobación',
      ],
      'zh-CN': [
        '免费评估：脉象、症状、生活习惯',
        '为您量身制定的方案',
        '纤细、无菌、一次性针具',
        '草本建议完全自愿，须经您同意',
      ],
    },
    notes: {
      en: [
        'New clients: please call or text (626) 578-9999 to book your first visit.',
        'We do not currently bill insurance, but can provide a superbill — text us after your session to request one.',
        'Please cancel or reschedule at least 24 hours in advance.',
      ],
      es: [
        'Clientes nuevos: llame o envíe un mensaje al (626) 578-9999 para reservar su primera visita.',
        'Actualmente no facturamos al seguro, pero podemos emitir un “superbill”; envíenos un mensaje después de su sesión para solicitarlo.',
        'Cancele o reprograme con al menos 24 horas de anticipación.',
      ],
      'zh-CN': [
        '新客户：请致电或发短信至 (626) 578-9999 预约首次就诊。',
        '目前不直接向保险公司申报，但可提供收费明细（Superbill），疗程后发短信即可索取。',
        '如需取消或改期，请至少提前 24 小时告知。',
      ],
    },
    prices: [
      {
        id: 'acupuncture-session',
        durationMin: 45,
        durationMax: 60,
        flat: 80,
        booking: 'call-or-text',
        note: {
          en: 'Includes a complimentary assessment.',
          es: 'Incluye una evaluación sin costo.',
          'zh-CN': '含免费评估。',
        },
        status: 'verified-source',
      },
    ],
    booking: {
      mode: 'call-or-text',
      note: {
        en: 'New acupuncture clients are asked to call or text to book.',
        es: 'A los nuevos clientes de acupuntura se les pide llamar o enviar un mensaje para reservar.',
        'zh-CN': '针灸新客户请来电或发短信预约。',
      },
    },
    art: 'ink',
    related: ['tui-na-massage', 'shiatsu-massage', 'deep-tissue-massage'],
    seo: {
      title: {
        en: 'Acupuncture in Pasadena — George Shi, L.Ac. & Benjamin Leventer, DAIM, L.Ac.',
        es: 'Acupuntura en Pasadena — George Shi, L.Ac. y Benjamin Leventer, DAIM, L.Ac.',
        'zh-CN': '帕萨迪纳针灸 — 施建民 L.Ac. 与 Benjamin Leventer DAIM, L.Ac.',
      },
      description: {
        en: 'Acupuncture at A Beautiful Day Spa, Pasadena: $80 sessions of 45–60 minutes with a complimentary assessment. Superbills available. Call or text to book.',
        es: 'Acupuntura en A Beautiful Day Spa, Pasadena: sesiones de $80 de 45–60 minutos con evaluación sin costo. Llame o envíe un mensaje para reservar.',
        'zh-CN':
          'A Beautiful Day Spa（帕萨迪纳）针灸：每次 $80，约 45–60 分钟，含免费评估，可提供收费明细。请来电或短信预约。',
      },
    },
    reviewNotes: [
      'Current site describes “non-invasive chiropractic adjustments” as part of acupuncture sessions. Not republished — confirm scope-of-practice wording with the practitioners.',
      'Current site offers “Birth Induction through Manual Therapy: $170.” Not republished pending practitioner and compliance review.',
      'Current acupuncture FAQ states that research demonstrates effects on multiple body systems and that acupuncture “can help to resolve pain”. Rewritten in neutral language; practitioner review required.',
      'Custom personalized herbs ($6–10 per day) are mentioned only as optional guidance; confirm whether to list the price.',
      '“Free Diagnosis” is published as “complimentary assessment”; confirm wording.',
    ],
  },
];

export const massageSlugs = treatments.filter((t) => t.slug !== 'acupuncture').map((t) => t.slug);

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}

export function isTreatmentSlug(slug: string): slug is TreatmentSlug {
  return treatments.some((t) => t.slug === slug);
}
