import type { Localized } from './types';

/** Booking & cancellation policy, transcribed from the current Spa Etiquette page. */
export const cancellationPolicy = {
  massageNoticeHours: 4,
  acupunctureNoticeHours: 24,
  massageLateFeePercent: 50,
  acupunctureLateFeePercent: 100,
  noShowFeePercent: 100,
  summary: {
    en: [
      'Your appointment time is reserved especially for you. If you need to cancel or reschedule a massage, please do so at least 4 hours before your appointment. For acupuncture, please give at least 24 hours’ notice.',
      'Massage appointments not cancelled in time may be charged 50% of the service; acupuncture appointments may be charged 100%. No-shows are charged the full amount of the appointment.',
      'We don’t book or cancel appointments by email — please use the online booking system or call (626) 578-9999.',
    ],
    es: [
      'Su horario está reservado especialmente para usted. Si necesita cancelar o reprogramar un masaje, hágalo al menos 4 horas antes de su cita. Para acupuntura, avise con al menos 24 horas de anticipación.',
      'Las citas de masaje no canceladas a tiempo pueden cobrarse al 50 % del servicio; las de acupuntura, al 100 %. Las ausencias sin aviso se cobran por el importe total de la cita.',
      'No reservamos ni cancelamos citas por correo electrónico: use el sistema de reservas en línea o llame al (626) 578-9999.',
    ],
    'zh-CN': [
      '您的预约时段是专门为您保留的。如需取消或改期按摩，请至少提前 4 小时告知；针灸请至少提前 24 小时告知。',
      '未按时取消的按摩预约可能收取服务费用的 50%，针灸预约可能收取 100%。未到场者将收取预约的全额费用。',
      '我们不通过电子邮件预约或取消，请使用在线预约系统或致电 (626) 578-9999。',
    ],
  } satisfies Localized<string[]>,
};

/** Current job posting from jobs.html. Owner must confirm the position is still open before launch. */
export const careers = {
  open: true,
  applyEmail: 'info@beautifuldayspa.com',
  applySubject: 'Front Desk Wanted',
  positions: [
    {
      id: 'front-desk',
      title: {
        en: 'Front Desk Receptionist (Full-Time)',
        es: 'Recepcionista (tiempo completo)',
        'zh-CN': '前台接待（全职）',
      },
      pay: {
        en: 'Starting at $21/hour on weekdays and $23/hour on weekends.',
        es: 'Desde $21/hora entre semana y $23/hora los fines de semana.',
        'zh-CN': '工作日起薪每小时 $21，周末每小时 $23。',
      },
      summary: {
        en: 'We’re looking for a bilingual English/Mandarin receptionist to join our growing team. No experience necessary — we will train you.',
        es: 'Buscamos una persona bilingüe inglés/mandarín para recepción que se una a nuestro equipo. No se necesita experiencia: le capacitamos.',
        'zh-CN': '我们正在招聘一名中英双语前台接待，加入我们不断壮大的团队。无需经验，我们提供培训。',
      },
      offer: {
        en: [
          'Paid on-duty lunch break — you’re paid for your entire shift.',
          'Work alongside the owner and a team who care about giving clients the best value.',
          'Room to grow: we plan to open a second location and promote from within.',
        ],
        es: [
          'Almuerzo pagado durante el turno: se le paga el turno completo.',
          'Trabaje junto al propietario y un equipo que se preocupa por ofrecer el mejor valor a los clientes.',
          'Posibilidad de crecer: planeamos abrir una segunda ubicación y promover desde dentro.',
        ],
        'zh-CN': [
          '带薪在岗午餐——整个班次都计薪。',
          '与店主及用心为顾客提供最佳价值的团队共事。',
          '发展空间：我们计划开设第二家分店，并优先内部晋升。',
        ],
      },
      requirements: {
        en: [
          'Fluent English and at least conversational Mandarin (you don’t need to be fluent in Chinese, but basic understanding is required).',
          'Presentable, honest, upbeat and energetic.',
        ],
        es: [
          'Inglés fluido y al menos mandarín conversacional (no necesita dominar el chino, pero sí entenderlo a nivel básico).',
          'Buena presencia, honestidad, actitud positiva y energía.',
        ],
        'zh-CN': [
          '英语流利，并至少能进行基本的普通话会话（不要求中文流利，但需具备基本理解能力）。',
          '形象得体、诚实、积极、有活力。',
        ],
      },
      duties: {
        en: [
          'Answering phone calls',
          'Assigning guests to therapists',
          'Organizing and booking appointments',
          'Entering guest information into the computer',
        ],
        es: [
          'Atender llamadas',
          'Asignar clientes a terapeutas',
          'Organizar y reservar citas',
          'Ingresar datos de clientes en la computadora',
        ],
        'zh-CN': ['接听电话', '为顾客安排按摩师', '整理并预约时段', '录入顾客资料'],
      },
    },
  ],
};
