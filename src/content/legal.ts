import type { Localized } from './types';

/**
 * Privacy policy and terms. They describe how THIS website actually behaves (verified against the
 * code) and restate the spa's published booking policies. They are not legal advice and must be
 * reviewed by the business's legal adviser before launch (see docs/CONTENT_INVENTORY.md).
 */
export type LegalSection = { id: string; heading: Localized; body: Localized<string[]> };

export const legalUpdated = '2026-12-17';

export const privacySections: LegalSection[] = [
  {
    id: 'summary',
    heading: { en: 'In short', es: 'En resumen', 'zh-CN': '简要说明' },
    body: {
      en: [
        'This website collects as little information as possible. You can browse every page without an account. We never ask for payment details or medical history on this website, and we do not sell personal information.',
      ],
      es: [
        'Este sitio web recopila la menor cantidad de información posible. Puede ver todas las páginas sin crear una cuenta. Nunca pedimos datos de pago ni historial médico en este sitio y no vendemos información personal.',
      ],
      'zh-CN': [
        '本网站尽可能少地收集信息。您无需注册即可浏览所有页面。我们从不在本网站索取付款信息或病史，也不出售个人信息。',
      ],
    },
  },
  {
    id: 'contact-form',
    heading: { en: 'Messages you send us', es: 'Mensajes que nos envía', 'zh-CN': '您发送给我们的留言' },
    body: {
      en: [
        'When you use the contact form, we receive your name, email address, optional phone number, the topic you choose and your message. It is delivered to the spa by email so we can reply, and is not stored in a database on this website.',
        'Please don’t include health details in the form. For health questions, call or speak with your practitioner in person.',
        'To protect the form from abuse, the server briefly keeps a count of recent submissions per network address in memory. It is not linked to your name and is discarded within minutes.',
      ],
      es: [
        'Cuando usa el formulario de contacto, recibimos su nombre, correo electrónico, teléfono opcional, el tema que elija y su mensaje. Se envía a la spa por correo electrónico para que podamos responder y no se guarda en una base de datos de este sitio.',
        'Por favor, no incluya datos de salud en el formulario. Para preguntas de salud, llámenos o hable con su terapeuta en persona.',
        'Para proteger el formulario contra abusos, el servidor guarda brevemente en memoria un recuento de envíos recientes por dirección de red. No se vincula con su nombre y se descarta en minutos.',
      ],
      'zh-CN': [
        '使用联系表单时，我们会收到您的姓名、电子邮箱、可选的电话号码、所选主题及留言内容。这些信息通过电子邮件发送给本店以便回复，不会存储在本网站的数据库中。',
        '请勿在表单中填写健康信息。如有健康相关问题，请致电或当面咨询您的理疗师。',
        '为防止表单被滥用，服务器会在内存中短暂记录每个网络地址的近期提交次数。该记录不与您的姓名关联，几分钟内即会清除。',
      ],
    },
  },
  {
    id: 'booking',
    heading: {
      en: 'Online booking and gift certificates',
      es: 'Reservas en línea y certificados de regalo',
      'zh-CN': '在线预约与礼券',
    },
    body: {
      en: [
        'Appointments and gift certificates are handled by Booker by Mindbody on its own secure website. Information you enter there — including any payment details — goes directly to Booker and is governed by Booker’s and Mindbody’s privacy policies. This website never sees or stores it.',
      ],
      es: [
        'Las citas y los certificados de regalo se gestionan en el sitio seguro de Booker by Mindbody. La información que introduzca allí, incluidos los datos de pago, va directamente a Booker y se rige por las políticas de privacidad de Booker y Mindbody. Este sitio nunca la ve ni la guarda.',
      ],
      'zh-CN': [
        '预约和礼券由 Booker by Mindbody 在其安全网站上处理。您在该网站输入的信息（包括付款信息）将直接提交给 Booker，并受 Booker 及 Mindbody 隐私政策约束。本网站不会查看或存储这些信息。',
      ],
    },
  },
  {
    id: 'maps',
    heading: { en: 'Maps', es: 'Mapas', 'zh-CN': '地图' },
    body: {
      en: [
        'The interactive Google map loads only when you choose “Show interactive map”. Until then, no request is made to Google. Directions links open Google Maps or Apple Maps, which have their own privacy policies.',
      ],
      es: [
        'El mapa interactivo de Google solo se carga cuando elige “Mostrar mapa interactivo”. Hasta entonces no se envía ninguna solicitud a Google. Los enlaces de indicaciones abren Google Maps o Apple Maps, que tienen sus propias políticas de privacidad.',
      ],
      'zh-CN': [
        '仅当您点击“显示互动地图”时才会加载 Google 地图，在此之前不会向 Google 发出任何请求。导航链接会打开 Google 地图或 Apple 地图，它们各有自己的隐私政策。',
      ],
    },
  },
  {
    id: 'storage',
    heading: {
      en: 'Cookies and storage on your device',
      es: 'Cookies y almacenamiento en su dispositivo',
      'zh-CN': 'Cookie 与本地存储',
    },
    body: {
      en: [
        'We use one functional cookie (NEXT_LOCALE) to remember your language. Your browser’s local storage remembers whether you paused animations and whether you dismissed the “add to home screen” suggestion. None of these are used for advertising or tracking.',
        'If you add the site to your home screen, your browser keeps copies of recently viewed pages and images so they open faster and work offline. Forms, booking pages and any personal information are never stored this way.',
      ],
      es: [
        'Usamos una cookie funcional (NEXT_LOCALE) para recordar su idioma. El almacenamiento local de su navegador recuerda si pausó las animaciones y si descartó la sugerencia de “añadir a la pantalla de inicio”. Nada de esto se usa para publicidad ni seguimiento.',
        'Si añade el sitio a su pantalla de inicio, su navegador guarda copias de páginas e imágenes vistas recientemente para que se abran más rápido y funcionen sin conexión. Los formularios, las páginas de reserva y la información personal nunca se guardan de esta forma.',
      ],
      'zh-CN': [
        '我们使用一个功能性 Cookie（NEXT_LOCALE）来记住您选择的语言。浏览器的本地存储会记住您是否暂停了动画，以及是否关闭了“添加到主屏幕”提示。这些均不用于广告或追踪。',
        '如果您将本网站添加到主屏幕，浏览器会保存最近浏览的页面和图片副本，以便更快打开并可离线查看。表单、预约页面及任何个人信息都不会以这种方式存储。',
      ],
    },
  },
  {
    id: 'analytics',
    heading: { en: 'Analytics', es: 'Analítica', 'zh-CN': '访问统计' },
    body: {
      en: [
        'If the spa turns on website analytics, it will use a privacy-focused, cookie-free service that counts visits and button clicks in aggregate. It honours your browser’s “Do Not Track” setting, and no names, contact details, messages or health information are ever sent to it.',
      ],
      es: [
        'Si la spa activa la analítica del sitio, usará un servicio centrado en la privacidad y sin cookies que cuenta visitas y clics de forma agregada. Respeta la opción “No rastrear” de su navegador y nunca recibe nombres, datos de contacto, mensajes ni información de salud.',
      ],
      'zh-CN': [
        '如本店启用网站统计，将使用注重隐私、不使用 Cookie 的服务，仅汇总统计访问量和按钮点击。该服务遵循浏览器的“请勿追踪”设置，绝不会接收姓名、联系方式、留言或健康信息。',
      ],
    },
  },
  {
    id: 'contact',
    heading: { en: 'Questions and requests', es: 'Preguntas y solicitudes', 'zh-CN': '问题与请求' },
    body: {
      en: [
        'To ask what information we hold about you, or to have a message you sent deleted, email info@beautifuldayspa.com or call (626) 578-9999. California residents may have additional rights under state law.',
      ],
      es: [
        'Para saber qué información tenemos sobre usted o pedir que se elimine un mensaje que nos envió, escriba a info@beautifuldayspa.com o llame al (626) 578-9999. Los residentes de California pueden tener derechos adicionales según la ley estatal.',
      ],
      'zh-CN': [
        '如需了解我们持有的关于您的信息，或要求删除您发送的留言，请发送电子邮件至 info@beautifuldayspa.com 或致电 (626) 578-9999。加州居民可能依州法律享有其他权利。',
      ],
    },
  },
];

export const termsSections: LegalSection[] = [
  {
    id: 'booking',
    heading: { en: 'Booking', es: 'Reservas', 'zh-CN': '预约' },
    body: {
      en: [
        'Most massages can be booked online through Booker by Mindbody. Shiatsu, Tui Na and first acupuncture visits are booked by phone or text. Thirty-minute sessions are offered when a therapist is available and can’t be booked in advance.',
        'An appointment is confirmed only by the booking system or by our front desk — never by this website. Online bookings are matched with an available therapist; to request a specific therapist, text us.',
      ],
      es: [
        'La mayoría de los masajes pueden reservarse en línea mediante Booker by Mindbody. Shiatsu, Tui Na y las primeras visitas de acupuntura se reservan por teléfono o mensaje de texto. Las sesiones de 30 minutos se ofrecen según disponibilidad y no se pueden reservar con anticipación.',
        'Una cita solo queda confirmada por el sistema de reservas o por nuestra recepción, nunca por este sitio web. Las reservas en línea se asignan a un terapeuta disponible; para pedir uno en particular, envíenos un mensaje de texto.',
      ],
      'zh-CN': [
        '大多数按摩可通过 Booker by Mindbody 在线预约。指压、推拿及首次针灸需致电或发短信预约。30 分钟疗程视按摩师空档提供，不接受提前预约。',
        '预约仅由预约系统或前台确认，本网站不会确认预约。在线预约将随机安排空闲的按摩师；如需指定按摩师，请发短信告知。',
      ],
    },
  },
  {
    id: 'cancellation',
    heading: { en: 'Cancellations and no-shows', es: 'Cancelaciones y ausencias', 'zh-CN': '取消与未到场' },
    body: {
      en: [
        'Please cancel or reschedule massage appointments at least 4 hours ahead, and acupuncture at least 24 hours ahead. Late cancellations may be charged 50% of the massage service or 100% of the acupuncture service. No-shows are charged the full amount.',
        'We don’t accept bookings or cancellations by email — please use online booking or call (626) 578-9999.',
      ],
      es: [
        'Cancele o reprograme los masajes con al menos 4 horas de anticipación y la acupuntura con al menos 24 horas. Las cancelaciones tardías pueden cobrarse al 50 % del masaje o al 100 % de la acupuntura. Las ausencias sin aviso se cobran por el importe total.',
        'No aceptamos reservas ni cancelaciones por correo electrónico: use la reserva en línea o llame al (626) 578-9999.',
      ],
      'zh-CN': [
        '按摩请至少提前 4 小时取消或改期，针灸请至少提前 24 小时。逾时取消可能收取按摩服务费用的 50% 或针灸服务费用的 100%。未到场者将收取全额费用。',
        '我们不接受通过电子邮件预约或取消，请使用在线预约或致电 (626) 578-9999。',
      ],
    },
  },
  {
    id: 'prices',
    heading: { en: 'Prices and payment', es: 'Precios y pago', 'zh-CN': '价格与付款' },
    body: {
      en: [
        'Prices shown on this website are the spa’s published rates: a cash rate and a rate for card and other payment methods. Prices can change; the price confirmed when you book or check in applies. Payment is taken at the spa or through the booking provider — never on this website.',
      ],
      es: [
        'Los precios de este sitio son las tarifas publicadas de la spa: una tarifa en efectivo y otra para tarjeta y otros medios de pago. Los precios pueden cambiar; se aplica el precio confirmado al reservar o al registrarse. El pago se realiza en la spa o a través del proveedor de reservas, nunca en este sitio.',
      ],
      'zh-CN': [
        '本网站所示价格为本店公布的价格，分为现金价及刷卡和其他付款方式价格。价格可能调整，以预约或到店登记时确认的价格为准。付款在店内或通过预约平台完成，绝不会在本网站进行。',
      ],
    },
  },
  {
    id: 'gift',
    heading: { en: 'Gift certificates', es: 'Certificados de regalo', 'zh-CN': '礼券' },
    body: {
      en: [
        'Gift certificates are sold and issued through Booker by Mindbody and are subject to the terms shown at purchase. The certificate shown on this website is a sample illustration.',
      ],
      es: [
        'Los certificados de regalo se venden y emiten a través de Booker by Mindbody y están sujetos a los términos mostrados al comprarlos. El certificado que aparece en este sitio es una ilustración de muestra.',
      ],
      'zh-CN': ['礼券通过 Booker by Mindbody 销售和发放，并受购买时显示的条款约束。本网站展示的礼券仅为示例图样。'],
    },
  },
  {
    id: 'health',
    heading: { en: 'Your health', es: 'Su salud', 'zh-CN': '您的健康' },
    body: {
      en: [
        'Please tell your therapist or acupuncturist about any condition, injury, pregnancy or medication that may affect your treatment. Massage and acupuncture complement — but do not replace — care from your physician. Information on this website is general and is not medical advice.',
      ],
      es: [
        'Informe a su terapeuta o acupunturista sobre cualquier afección, lesión, embarazo o medicamento que pueda afectar su tratamiento. El masaje y la acupuntura complementan, pero no sustituyen, la atención de su médico. La información de este sitio es general y no constituye consejo médico.',
      ],
      'zh-CN': [
        '如有任何可能影响疗程的身体状况、伤病、怀孕或用药，请告知您的按摩师或针灸师。按摩和针灸可作为辅助，但不能取代医生的诊治。本网站信息仅供一般参考，不构成医疗建议。',
      ],
    },
  },
  {
    id: 'website',
    heading: { en: 'Using this website', es: 'Uso de este sitio web', 'zh-CN': '网站使用' },
    body: {
      en: [
        'We work to keep this website accurate and available, but it is provided as is. Links to other websites, such as the booking provider and map services, are governed by those sites’ own terms. The artwork and text on this website belong to A Beautiful Day Spa.',
      ],
      es: [
        'Procuramos que este sitio sea preciso y esté disponible, pero se ofrece tal cual. Los enlaces a otros sitios, como el proveedor de reservas y los servicios de mapas, se rigen por sus propios términos. Las ilustraciones y textos de este sitio pertenecen a A Beautiful Day Spa.',
      ],
      'zh-CN': [
        '我们努力确保本网站内容准确、可用，但网站按现状提供。指向其他网站（如预约平台和地图服务）的链接受这些网站各自条款约束。本网站的插画与文字归 A Beautiful Day Spa 所有。',
      ],
    },
  },
];
