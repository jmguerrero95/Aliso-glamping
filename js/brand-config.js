/**
 * Configuración Marca Blanca — ALISO Refugio de Bosque
 * ----------------------------------------------------
 * Edite este único archivo para adaptar el sitio a cualquier
 * glamping, cabaña de montaña u hotel boutique.
 */
window.BRAND_CONFIG = {
  brandName: 'ALISO',
  brandSubtitleEs: 'Refugio de Bosque',
  brandSubtitleEn: 'Forest Retreat',
  legalName: 'ALISO Hospedaje Rural S.A.S.',
  locationShortEs: 'Vereda Piedra Alta, Km 6.4 · Reserva de Niebla',
  locationShortEn: 'Piedra Alta Road, Km 6.4 · Cloud Forest Reserve',
  altitude: '2.420 m s.n.m.',
  hectares: '28',
  coordinates: {
    label: '06°11′42″N · 75°23′18″W',
    lat: 6.195,
    lng: -75.3883,
    mapsUrl: 'https://maps.google.com/?q=6.195,-75.3883'
  },
  contact: {
    email: 'estadias@refugioaliso.com',
    phoneDisplay: '+57 314 555 0194',
    phoneHref: '+573145550194',
    whatsappNumber: '573145550194',
    instagram: '@refugioaliso',
    checkIn: '15:00',
    checkOut: '12:00',
    conciergeHoursEs: '07:00 – 22:00 diario',
    conciergeHoursEn: '07:00 – 22:00 daily'
  },
  weatherSnapshot: {
    tempC: 15,
    minC: 9,
    maxC: 19,
    humidity: 78,
    conditionEs: 'Niebla ligera al alba',
    conditionEn: 'Light morning mist',
    sunsetTime: '18:04'
  },
  currencies: {
    USD: { symbol: '$', code: 'USD', rate: 1, decimals: 0, locale: 'en-US' },
    COP: { symbol: '$', code: 'COP', rate: 4150, decimals: 0, locale: 'es-CO' },
    EUR: { symbol: '€', code: 'EUR', rate: 0.92, decimals: 0, locale: 'es-ES' }
  },
  defaultCurrency: 'USD',
  defaultLanguage: 'es',
  pricing: {
    taxRate: 0.19, // 19% IVA (exento para visitantes extranjeros con sello de ingreso)
    depositRate: 0.30, // 30% anticipo para confirmar fecha
    extraGuestFeeUSD: 55
  },
  promoCodes: {
    ALISO10: { percent: 10, labelEs: 'Cortesía estadía directa (-10%)', labelEn: 'Direct stay courtesy (-10%)' },
    PORTAFOLIO15: { percent: 15, labelEs: 'Tarifa demostración (-15%)', labelEn: 'Showcase demo rate (-15%)' }
  },
  demoNote: {
    es: 'Sitio demostrativo de marca blanca. Las reservas, tarifas y códigos promocionales son interactivos pero no procesan cargos reales.',
    en: 'White-label portfolio showcase. Bookings, rates, and promo codes are interactive but do not process real charges.'
  },
  year: 2026
};
