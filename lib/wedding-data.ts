export type GuestGender = 'F' | 'M'

export const weddingData = {
  seo: {
    title: 'Katrin & Marco — Nuestra Boda',
    applicationName: 'Invitación de boda · Katrin & Marco',
    description: 'Nos complace invitarte a nuestra boda',
    socialImageAlt: 'Ilustración en acuarela de Katrin y Marco con sus tres perritos en un jardín de flores',
  },
  defaults: {
    recipientName: 'Ti',
    recipientNameByGender: {
      F: 'Querida invitada',
      M: 'Querido invitado',
    },
    guestPasses: 'Tu lugar está reservado',
  },
  couple: {
    bride: 'Katrin',
    groom: 'Marco',
    displayNames: 'Katrin & Marco',
    connector: '&',
    initials: 'K & M',
  },
  date: {
    isoStart: '2026-12-26T16:00:00-04:00',
    timeZoneLabel: 'Hora de Bolivia · UTC−4',
    artworkCaption: '26 · XII · 2026',
    weekday: 'Sábado',
    day: '26',
    month: 'Diciembre',
    year: '2026',
    time: '16:00 hrs.',
  },
  places: {
    country: 'Bolivia',
    ceremonyName: 'Parroquia San Lorenzo',
    ceremonyMapUrl: 'https://maps.app.goo.gl/ZKxiVYaWBgHkAm4V9',
    receptionName: 'Salón de eventos Villa Fiorita',
    receptionMapUrl: 'https://maps.app.goo.gl/wcthNKMTwXFUWfGPA',
    giftStoreMapUrl: 'https://maps.app.goo.gl/cGu5BcYDSFTXN67T9',
  },
  confirmation: {
    whatsappPhoneNumber: '59169459869',
    messageTemplate: 'Gracias por la invitación a este lindo día, confirmo mi asistencia. Atte:{name}',
  },
    giftMessage: {
    // WhatsApp de la tienda de regalos (Nuestra Boda HomeStore SRL), con código de país de Bolivia
    whatsappPhoneNumber: '59164625531',
    messageTemplate:
      '{greeting}, escribo por la boda de Katrin y Marco. Recibí su invitación y quisiera consultar sobre la sugerencia de regalos. ¡Muchas gracias!',
    greetings: {
      morning: 'Buenos días',
      afternoon: 'Buenas tardes',
      evening: 'Buenas noches',
    },
  },
  copy: {
    cover: {
      regionLabel: 'Portada de la invitación',
      eyebrow: 'Una celebración de amor',
      openingMessage: 'Con todo nuestro amor…',
      openInstruction: 'Toca el sello para ingresar a la invitación',
      sealAriaLabel: 'Romper el sello y abrir la invitación de {couple}',
      bottomNote: 'Con amor, {initials}',
      recipientLabelByGender: {
        F: 'Para nuestra invitada',
        M: 'Para nuestro invitado',
        default: 'Invitación especial para',
      },
    },
    calendar: {
      kicker: 'Reserva la fecha',
      label: 'Calendario de {month} de {year}',
      selectedDay: '{weekday} {day} de {month} de {year}',
      note: 'Un día para guardar en el corazón',
      dayLabels: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
    },
    countdown: {
      ariaLabel: 'Cuenta regresiva: {remaining}',
      remaining: '{days} días, {hours} horas, {minutes} minutos y {seconds} segundos',
      calculating: 'Calculando el tiempo restante',
      labels: ['Días', 'Hrs.', 'Min.', 'Seg.'],
      heading: 'La cuenta regresiva',
      subheading: 'Falta cada vez menos para nuestro gran día',
    },
    hero: {
      eyebrow: 'Una historia, un camino, un para siempre',
      introduction: 'Con amor, te invitamos a nuestra boda',
      illustrationAlt: 'Ilustración en acuarela de {couple} con sus tres perritos en un jardín lleno de flores',
      sideNote: 'Con cariño',
      scrollLabel: 'La fecha',
      scrollAriaLabel: 'Desplazarse a la fecha y cuenta regresiva',
    },
    date: {
      eyebrow: 'El comienzo de nuestro siempre',
      title: 'Guarda la fecha',
      subheading: 'Nos encantará compartirlo contigo',
      topline: 'Una tarde para celebrar',
    },
    invitation: {
      closingNote: 'Con ilusión te esperamos',
    },
    guest: {
      eyebrow: 'Una invitación especial',
      title: 'Con cariño para',
      titleByGender: {
        F: 'Querida',
        M: 'Querido',
      },
      reservation: 'Para lo que hemos reservado:',
      pass: 'pase',
      passes: 'pases',
      confirmationButton: 'CONFIRMAR ASISTENCIA',
    },
    parents: {
      eyebrow: 'Con gratitud y amor',
      title: 'CON LA BENDICIÓN DE DIOS Y DE NUESTROS PADRES',
      groomHeading: 'Padres del Novio',
      brideHeading: 'Padres de la Novia',
    },
    ceremony: {
      eyebrow: 'Unidos ante Dios',
      title: 'Ceremonia Religiosa',
    },
    celebration: {
      eyebrow: 'Sigamos celebrando',
      title: 'Celebración',
      venueNote: 'El matrimonio civil se realizará en el mismo salón.',
      timelineLabel: 'Programa de la celebración',
    },
    map: {
      openButton: 'VER UBICACIÓN',
      openAriaLabel: 'Ver ubicación de {venue}',
    },
    dressCode: {
      eyebrow: 'Para celebrar con elegancia',
      title: 'Dress Code: Formal',
      description: 'Te pedimos vestimenta formal para acompañarnos en este día.',
      note: 'El color blanco está reservado para la novia.',
    },
    gifts: {
      eyebrow: 'Un detalle con cariño',
      title: 'Sugerencia de regalos',
      description: 'Tu presencia es nuestro mayor regalo. Si deseas obsequiarnos algo, agradeceremos de corazón tu cariño con una sugerencia de regalo.',
      qrAlt: 'Logo de Nuestra Boda HomeStore SRL con un código QR de WhatsApp para regalos y el teléfono 64625531.',
      storeMapLabel: 'Ver ubicación de la tienda',
            storeMapLabel: 'Ver ubicación de la tienda',
qrCaption: 'Escanea el código con otro celular',
messageHint: 'o, si estás desde tu celular',
messageButton: 'ESCRIBIR A LA TIENDA',
    },
  },
  schedule: [
    { time: '17:30', event: 'Ceremonia civil', icon: 'civil' },
    { time: '18:30', event: 'Recepción', icon: 'reception' },
    { time: '19:00', event: 'Vals de honor', icon: 'dance' },
    { time: '19:30', event: 'Brindis', icon: 'toast' },
    { time: '21:00', event: 'Cena', icon: 'dinner' },
    { time: '22:00', event: 'Lanzamiento del ramo', icon: 'bouquet' },
  ],
  parents: {
    bride: ['Jesús Dunstan Herrera Espinoza', 'Mirtha Eulalia Vargas Rodríguez'],
    groom: ['Marco Antonio Serrano Tejerina', 'Rosa Bazán'],
  },
  phrase: {
    text: 'Más valen dos que uno, porque obtienen más fruto de su esfuerzo. Si uno cae, el otro lo levanta.',
    attribution: 'Eclesiastés 4:9–10',
  },
} as const

export function formatWeddingText(
  template: string,
  values: Record<string, string | number> = {},
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
}
