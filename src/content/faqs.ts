import type { Faq } from './types';

/** Spa etiquette & FAQs, adapted from the current Spa Etiquette page and booking notes. */
export const faqs: Faq[] = [
  {
    id: 'what-to-wear',
    group: 'massage',
    question: {
      en: 'What should I wear to my massage?',
      es: '¿Qué debo llevar a mi masaje?',
      'zh-CN': '按摩时应该穿什么？',
    },
    answer: {
      en: [
        'Anything comfortable. Clothing that’s easy to take off — like sweats — is ideal, but don’t worry if you arrive in a three-piece suit; we’ll leave you plenty of time to change. Foot reflexology is done fully clothed.',
      ],
      es: [
        'Cualquier ropa cómoda. Lo ideal es ropa fácil de quitar, como ropa deportiva, pero no se preocupe si llega de traje: le daremos tiempo de sobra para cambiarse. La reflexología podal se realiza con ropa.',
      ],
      'zh-CN': [
        '穿着舒适即可。方便穿脱的衣服（如运动服）最理想；即使穿着正装前来也无妨，我们会留出充足的时间让您更衣。足部反射疗法无需更衣。',
      ],
    },
  },
  {
    id: 'undergarments',
    group: 'massage',
    question: {
      en: 'Do I need to remove my underwear?',
      es: '¿Debo quitarme la ropa interior?',
      'zh-CN': '需要脱掉内衣裤吗？',
    },
    answer: {
      en: [
        'It’s entirely up to you. Many guests keep their undergarments on; others prefer not to. If your focus areas are your lower back, hips or glutes, snug underwear can get in the way — briefs or similar usually work well.',
        'Either way, your therapist keeps you covered with a sheet or towel at all times. Only the area being massaged is uncovered.',
      ],
      es: [
        'Depende completamente de usted. Muchas personas se dejan la ropa interior; otras prefieren quitársela. Si sus zonas de enfoque son la zona lumbar, caderas o glúteos, la ropa interior ajustada puede estorbar; una prenda pequeña suele funcionar bien.',
        'En cualquier caso, su terapeuta la mantendrá cubierta con una sábana o toalla en todo momento. Solo se descubre la zona que se está masajeando.',
      ],
      'zh-CN': [
        '完全由您决定。许多顾客会保留内衣裤，也有人选择不穿。若重点部位是下背、髋部或臀部，较紧的内衣可能会有妨碍，三角款式通常更方便。',
        '无论如何，按摩师都会全程以床单或毛巾为您遮盖，只露出正在按摩的部位。',
      ],
    },
  },
  {
    id: 'during',
    group: 'massage',
    question: {
      en: 'What should I do during the massage?',
      es: '¿Qué debo hacer durante el masaje?',
      'zh-CN': '按摩过程中我需要做什么？',
    },
    answer: {
      en: [
        'Close your eyes and relax. Speak up anytime if the pressure, the room temperature or anything else isn’t right — your therapist would much rather adjust than have you uncomfortable.',
      ],
      es: [
        'Cierre los ojos y relájese. Avise en cualquier momento si la presión, la temperatura de la sala o cualquier otra cosa no es de su agrado: su terapeuta prefiere ajustar antes que verle incómodo.',
      ],
      'zh-CN': [
        '闭上眼睛放松即可。如果力道、室温或其他任何方面不合适，请随时告诉按摩师——我们宁可随时调整，也不希望您感到不适。',
      ],
    },
  },
  {
    id: 'why-affordable',
    group: 'general',
    question: {
      en: 'Why are your massages so affordable?',
      es: '¿Por qué sus masajes son tan accesibles?',
      'zh-CN': '为什么你们的价格这么实惠？',
    },
    answer: {
      en: [
        'We keep the focus on what matters — skilled, caring massage — rather than costly extras. Instead of spending on luxury décor, we pass the savings on to you. That also means a full sixty-minute massage, not the 45- or 50-minute sessions many places call “one hour.”',
      ],
      es: [
        'Nos enfocamos en lo importante —un masaje hábil y atento— en lugar de lujos costosos. En vez de gastar en decoración de lujo, le trasladamos el ahorro. Eso también significa un masaje de sesenta minutos completos, no las sesiones de 45 o 50 minutos que muchos llaman “una hora”.',
      ],
      'zh-CN': [
        '我们把心思放在真正重要的事情上——专业、用心的按摩，而不是昂贵的排场。省下的装潢开销直接回馈给您。这也意味着实打实的 60 分钟按摩，而不是许多地方所谓“一小时”的 45 或 50 分钟。',
      ],
    },
  },
  {
    id: 'tipping',
    group: 'general',
    question: {
      en: 'What is a typical tip?',
      es: '¿Cuál es una propina habitual?',
      'zh-CN': '小费一般给多少？',
    },
    answer: {
      en: [
        'Most guests tip $15–$25 per hour. If you request a specific therapist, we kindly suggest $20 or more. Tipping is always at your discretion.',
      ],
      es: [
        'La mayoría de los clientes deja entre $15 y $25 por hora. Si solicita un terapeuta específico, sugerimos amablemente $20 o más. La propina siempre queda a su criterio.',
      ],
      'zh-CN': ['多数顾客每小时给 $15–$25 小费。如指定按摩师，建议 $20 或以上。小费金额由您自行决定。'],
    },
  },
  {
    id: 'specific-therapist',
    group: 'booking',
    question: {
      en: 'Can I book a specific therapist?',
      es: '¿Puedo reservar con un terapeuta específico?',
      'zh-CN': '可以指定按摩师吗？',
    },
    answer: {
      en: [
        'Online bookings are assigned to an available therapist. To request someone specific, text us at (626) 578-9999 or add your request in the booking notes.',
      ],
      es: [
        'Las reservas en línea se asignan a un terapeuta disponible. Para solicitar a alguien en particular, envíenos un mensaje al (626) 578-9999 o escriba su solicitud en las notas de la reserva.',
      ],
      'zh-CN': ['在线预约会由有空的按摩师接待。如需指定按摩师，请发短信至 (626) 578-9999，或在预约备注中注明。'],
    },
  },
  {
    id: 'thirty-minutes',
    group: 'booking',
    question: {
      en: 'Can I book a 30-minute massage?',
      es: '¿Puedo reservar un masaje de 30 minutos?',
      'zh-CN': '可以预约 30 分钟的按摩吗？',
    },
    answer: {
      en: [
        'Thirty-minute Signature, Swedish and foot massages are offered when a therapist is available, but they can’t be booked in advance. Call or stop by to ask.',
      ],
      es: [
        'Los masajes Signature, Sueco y de pies de treinta minutos se ofrecen cuando hay un terapeuta disponible, pero no se pueden reservar con anticipación. Llame o pase a preguntar.',
      ],
      'zh-CN': ['30 分钟的招牌、瑞典式与足部按摩视按摩师空档提供，不接受提前预约。欢迎来电或到店询问。'],
    },
  },
  {
    id: 'longer-sessions',
    group: 'booking',
    question: {
      en: 'Can I book a longer session?',
      es: '¿Puedo reservar una sesión más larga?',
      'zh-CN': '可以预约更长时间的疗程吗？',
    },
    answer: {
      en: [
        'Sixty-minute massages may be extended to 90 minutes or two hours, depending on availability. Ask when you book or call us to check.',
      ],
      es: [
        'Los masajes de sesenta minutos pueden extenderse a 90 minutos o dos horas, según disponibilidad. Pregunte al reservar o llámenos.',
      ],
      'zh-CN': ['60 分钟的按摩可视空档延长至 90 分钟或 2 小时。请在预约时询问或致电确认。'],
    },
  },
  {
    id: 'email-booking',
    group: 'booking',
    question: {
      en: 'Can I book or cancel by email?',
      es: '¿Puedo reservar o cancelar por correo electrónico?',
      'zh-CN': '可以通过电子邮件预约或取消吗？',
    },
    answer: {
      en: [
        'Please don’t — we don’t book or cancel appointments by email. Use our online booking system or give us a call so your change is confirmed right away.',
      ],
      es: [
        'Por favor, no lo haga: no reservamos ni cancelamos citas por correo electrónico. Use nuestro sistema de reservas en línea o llámenos para que su cambio se confirme de inmediato.',
      ],
      'zh-CN': ['请勿使用电子邮件——我们不通过电子邮件预约或取消。请使用在线预约系统或直接致电，以便即时确认。'],
    },
  },
  {
    id: 'what-is-acupuncture',
    group: 'acupuncture',
    question: {
      en: 'What is acupuncture?',
      es: '¿Qué es la acupuntura?',
      'zh-CN': '什么是针灸？',
    },
    answer: {
      en: [
        'Acupuncture is a practice of traditional Chinese medicine in which fine, sterile needles are placed at specific points on the body, known as acupuncture points or acupoints. Practitioners may also use techniques such as manual massage, heat (moxibustion), cupping or topical herbal liniments.',
        'Traditional Chinese medicine describes health in terms of balance — between yin and yang, and in the smooth flow of qi (pronounced “chee”) along pathways called meridians. Many people seek acupuncture for comfort and relaxation; your acupuncturist will talk with you about what to expect for your situation.',
      ],
      es: [
        'La acupuntura es una práctica de la medicina tradicional china en la que se colocan agujas finas y estériles en puntos específicos del cuerpo, llamados puntos de acupuntura. También pueden usarse técnicas como masaje manual, calor (moxibustión), ventosas o linimentos herbales tópicos.',
        'La medicina tradicional china describe la salud en términos de equilibrio, entre el yin y el yang, y en el flujo armonioso del qi (se pronuncia “chi”) a lo largo de vías llamadas meridianos. Muchas personas buscan la acupuntura para su comodidad y relajación; su acupunturista le explicará qué esperar en su caso.',
      ],
      'zh-CN': [
        '针灸是中医传统疗法之一，将纤细的无菌针具置于身体特定部位，即“穴位”。针灸师也可能配合推拿、艾灸、拔罐或外用草本药酒等方法。',
        '中医以“平衡”来理解健康——阴阳调和，气沿经络顺畅运行。许多人寻求针灸以获得舒适与放松；针灸师会根据您的情况，与您沟通可预期的效果。',
      ],
    },
  },
  {
    id: 'insurance',
    group: 'acupuncture',
    question: {
      en: 'Do you take insurance for acupuncture?',
      es: '¿Aceptan seguro para la acupuntura?',
      'zh-CN': '针灸可以使用保险吗？',
    },
    answer: {
      en: [
        'We don’t currently bill insurance directly, but we can generate a superbill for you to submit to your insurer. Text us after your session to request one.',
      ],
      es: [
        'Actualmente no facturamos directamente al seguro, pero podemos emitir un “superbill” para que usted lo presente a su aseguradora. Envíenos un mensaje después de su sesión para solicitarlo.',
      ],
      'zh-CN': [
        '目前不直接向保险公司申报，但可为您开具收费明细（Superbill），供您自行向保险公司申请。疗程后发短信即可索取。',
      ],
    },
  },
  {
    id: 'parking',
    group: 'visit',
    question: {
      en: 'Where do I park?',
      es: '¿Dónde me estaciono?',
      'zh-CN': '在哪里停车？',
    },
    answer: {
      en: [
        'Two options: two reserved spots behind the spa (via Market Alley from Mentor or Catalina Ave), or the Academy Center Lot at 45 N Catalina Ave — we reimburse up to $3. See Contact & Directions for details and a map.',
      ],
      es: [
        'Dos opciones: dos espacios reservados detrás del spa (por Market Alley desde Mentor o Catalina Ave), o el estacionamiento Academy Center en 45 N Catalina Ave: reembolsamos hasta $3. Consulte Contacto y cómo llegar para más detalles y un mapa.',
      ],
      'zh-CN': [
        '有两种选择：店后的两个专属车位（经 Mentor 或 Catalina Ave 进入 Market Alley），或位于 45 N Catalina Ave 的 Academy Center 停车场——我们报销最多 $3。详情与地图请见“联系与交通”。',
      ],
    },
  },
];
