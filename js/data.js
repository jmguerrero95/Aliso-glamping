/**
 * Base de datos editorial bilingüe — ALISO Refugio de Bosque
 * 47 fotografías únicas bajo licencia libre Unsplash (sin duplicados entre secciones).
 */
window.SITE_DATA = {
  heroImage: 'https://images.unsplash.com/photo-1694539748756-c211e49e07a0?auto=format&fit=crop&w=1800&h=1100&q=82',
  heroFallback: 'https://images.unsplash.com/photo-1631951856040-343735164e5b?auto=format&fit=crop&w=1800&h=1100&q=82',
  philosophyImages: {
    main: 'https://images.unsplash.com/photo-1502252430442-aac78f397426?auto=format&fit=crop&w=1000&h=1250&q=80',
    secondary: 'https://images.unsplash.com/photo-1504538352330-601f8d050f80?auto=format&fit=crop&w=900&h=675&q=80'
  },

  accommodations: [
    {
      id: 'domo-niebla',
      category: 'domo',
      code: 'R-01',
      name: { es: 'Domo Niebla', en: 'Niebla Dome' },
      tagline: {
        es: 'Cúpula geodésica sobre deck de roble con ventanal orientado al valle.',
        en: 'Geodesic dome on an oak deck facing the cloud-filled valley.'
      },
      areaM2: 54,
      maxGuests: 2,
      bedType: { es: 'Cama King · lino lavado', en: 'King bed · washed linen' },
      adultsOnly: true,
      petFriendly: false,
      priceWeekdayUSD: 265,
      priceWeekendUSD: 310,
      badge: { es: 'Solo adultos', en: 'Adults only' },
      description: {
        es: 'Levantado sobre pilotes para no interrumpir la escorrentía natural del terreno, el Domo Niebla mira de frente al corredor de nubes bajas. Adentro, la madera y una estufa de leña sellada sostienen una temperatura pareja cuando cae la tarde. El deck privado guarda un telescopio refractor para las noches despejadas de diciembre a marzo.',
        en: 'Elevated on timber stilts to preserve the forest slope, Niebla Dome faces the low cloud corridor. Inside, warm timber and a sealed wood stove hold steady warmth after dusk. The private deck keeps a refractor telescope ready for clear mountain nights.'
      },
      amenities: {
        es: [
          'Ventanal panorámico con cortinas blackout térmicas',
          'Tina de agua caliente al aire libre en el deck',
          'Estufa a leña con canasta seca renovada a diario',
          'Telescopio refractor y manta de lana de oveja',
          'Baño privado con ducha lluvia e infusiones botánicas',
          'Estación de café de origen en método V60'
        ],
        en: [
          'Panoramic window with thermal blackout curtains',
          'Private outdoor hot soaking tub on the deck',
          'Wood-burning stove restocked daily with seasoned oak',
          'Refractor telescope and heavy wool throw blanket',
          'En-suite rain shower with botanical bath infusions',
          'Single-origin V60 pour-over coffee station'
        ]
      },
      included: {
        es: ['Desayuno de montaña en el comedor o en el deck', 'Acceso libre a senderos propios', 'Estacionamiento privado en entrada'],
        en: ['Mountain breakfast served in-room or at the dining hall', 'Private forest trails access', 'Private parking at the gate']
      },
      images: [
        'https://images.unsplash.com/photo-1786881606983-fd34d27e4028?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1638939674935-02c70476ea20?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1638939674965-742241169eef?auto=format&fit=crop&w=1280&h=800&q=80'
      ],
      fallbackImage: 'https://images.unsplash.com/photo-1638939674935-02c70476ea20?auto=format&fit=crop&w=1280&h=800&q=80',
      unavailableOffsets: [3, 4, 11, 12, 19, 25]
    },
    {
      id: 'pabellon-cedro',
      category: 'vidrio',
      code: 'R-02',
      name: { es: 'Pabellón Cedro', en: 'Cedro Pavilion' },
      tagline: {
        es: 'Arquitectura de vidrio y cedro termotratado en el linde del pinar.',
        en: 'Glass and thermo-treated cedar pavilion tucked at the edge of the pines.'
      },
      areaM2: 68,
      maxGuests: 2,
      bedType: { es: 'Cama King · colchón de látex natural', en: 'King bed · natural latex' },
      adultsOnly: true,
      petFriendly: false,
      priceWeekdayUSD: 340,
      priceWeekendUSD: 395,
      badge: { es: 'Más solicitado', en: 'Most requested' },
      description: {
        es: 'Pensado para quienes prefieren líneas limpias y privacidad entre árboles altos. Dos muros completos de vidrio con cámara térmica abren el cuarto hacia los troncos de ciprés. La zona húmeda integra piedra volcánica tallada, ducha exterior resguardada y una tina de cedro rojo alimentada con agua de nacimiento.',
        en: 'Designed for travelers drawn to clean lines and woodland privacy. Two full walls of double-glazed glass open the room onto cypress trunks. The bath area pairs carved volcanic stone, a sheltered outdoor shower, and a red cedar soaking tub fed by spring water.'
      },
      amenities: {
        es: [
          'Cerramiento doble vidrio con control térmico y acústico',
          'Tina de cedro rojo exterior con agua de nacimiento',
          'Ducha de piedra interior y exterior',
          'Piso radiante en zona de descanso y baño',
          'Minibar curado con vinos de altura y quesos locales',
          'Parlante bluetooth de bajo perfil (sin televisores)'
        ],
        en: [
          'Double-glazed floor-to-ceiling acoustic glass walls',
          'Outdoor red cedar soaking tub with spring water',
          'Indoor and sheltered outdoor volcanic stone shower',
          'Radiant heated flooring in bedroom and bath',
          'Curated minibar with high-altitude wines and cheeses',
          'Compact acoustic speaker (screen-free room)'
        ]
      },
      included: {
        es: ['Desayuno servido hasta las 11:00', 'Una sesión de sauna de cedro (45 min)', 'Botella de vino joven de bienvenida'],
        en: ['Breakfast served until 11:00', 'One cedar sauna session (45 min)', 'Welcome bottle of regional wine']
      },
      images: [
        'https://images.unsplash.com/photo-1568707126892-99e6470ce9bf?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1642755622932-d1e0cb783dc5?auto=format&fit=crop&w=1280&h=800&q=80'
      ],
      fallbackImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1280&h=800&q=80',
      unavailableOffsets: [2, 8, 9, 16, 17, 23]
    },
    {
      id: 'refugio-aliso',
      category: 'cabana',
      code: 'R-03',
      name: { es: 'Refugio Aliso', en: 'Aliso Cabin' },
      tagline: {
        es: 'Cabaña de madera de dos niveles con altillo de lectura y fogatero propio.',
        en: 'Two-level timber cabin with reading loft and private stone fire pit.'
      },
      areaM2: 82,
      maxGuests: 3,
      bedType: { es: 'Cama King + diván de altillo', en: 'King bed + loft daybed' },
      adultsOnly: false,
      petFriendly: true,
      priceWeekdayUSD: 385,
      priceWeekendUSD: 440,
      badge: { es: 'Pet-friendly', en: 'Pet-friendly' },
      description: {
        es: 'Nuestra cabaña insignia combina estructura de pino patula, piso en roble macizo y una sala de doble altura que gira en torno a la estufa de hierro fundido. Recibimos perros de compañía con cama propia, cuencos de cerámica y salida directa a un claro privado del bosque.',
        en: 'Our signature cabin pairs pine framing, solid oak planks, and a double-height lounge anchored by a cast-iron stove. Well-behaved dogs are welcome with their own bed, stoneware bowls, and direct access to a fenced forest clearing.'
      },
      amenities: {
        es: [
          'Sala con chimenea de hierro fundido y leñera interior',
          'Altillo de lectura con selección editorial y juegos de mesa',
          'Fogatero de piedra en terraza cubierta',
          'Tina exterior con sales minerales de romero',
          'Kit de bienvenida para perros (cama, cuencos, toalla)',
          'Cocina auxiliar con prensa francesa y tetera eléctrica'
        ],
        en: [
          'Living room with cast-iron stove and firewood alcove',
          'Reading loft with curated books and board games',
          'Stone fire pit on the covered porch',
          'Outdoor soaking tub with rosemary mineral salts',
          'Dog welcome kit (bed, stoneware bowls, drying towel)',
          'Pantry nook with French press and gooseneck kettle'
        ]
      },
      included: {
        es: ['Desayuno de montaña y pan de masa madre', 'Kit de fogata nocturna', 'Acceso al sendero de la quebrada'],
        en: ['Mountain breakfast and sourdough bread', 'Evening campfire kit', 'Private creek trail access']
      },
      images: [
        'https://images.unsplash.com/photo-1790429633525-a507d614b80c?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1728649072511-bd946044a63b?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1547561993-9fe9f2af3fd4?auto=format&fit=crop&w=1280&h=800&q=80'
      ],
      fallbackImage: 'https://images.unsplash.com/photo-1547561993-9fe9f2af3fd4?auto=format&fit=crop&w=1280&h=800&q=80',
      unavailableOffsets: [5, 6, 13, 21, 22]
    },
    {
      id: 'casa-del-mirador',
      category: 'villa',
      code: 'R-04',
      name: { es: 'Casa del Mirador', en: 'Mirador House' },
      tagline: {
        es: 'La residencia más amplia de la finca, retirada al borde sur del cañón.',
        en: 'Our largest residence, set apart along the southern canyon rim.'
      },
      areaM2: 124,
      maxGuests: 4,
      bedType: { es: '2 suites con cama King', en: '2 en-suite King bedrooms' },
      adultsOnly: false,
      petFriendly: true,
      priceWeekdayUSD: 520,
      priceWeekendUSD: 595,
      badge: { es: 'Privacidad total', en: 'Full privacy' },
      description: {
        es: 'A ocho minutos a pie de Casa Madre, esta residencia independiente ofrece dos dormitorios simétricos separados por un comedor largo y una chimenea abierta. Cuenta con terraza de observación, mesa de cedro para cenas privadas atendidas por nuestro cocinero y tina caliente para cuatro personas.',
        en: 'An eight-minute walk from Casa Madre, this standalone residence separates two symmetrical bedrooms with a long timber dining table and open hearth. It offers a private overlook deck, space for chef-served dinners, and a four-person outdoor soaking tub.'
      },
      amenities: {
        es: [
          'Dos habitaciones en suite con lencería de 400 hilos',
          'Chimenea abierta de piedra y salón de estar independiente',
          'Tina climatizada para cuatro personas frente al cañón',
          'Mesa exterior para cenas privadas con leña',
          'Cava privada con selección de 12 etiquetas',
          'Apta para perros y estadías extendidas (Wi-Fi fibra)'
        ],
        en: [
          'Two en-suite bedrooms with 400-thread-count linen',
          'Open stone fireplace and separate lounge room',
          'Heated four-person soaking tub facing the canyon',
          'Outdoor cedar table for private wood-fired dinners',
          'Private wine cabinet with 12 regional labels',
          'Dog-friendly and suited for long stays (fiber Wi-Fi)'
        ]
      },
      included: {
        es: ['Desayuno privado en la casa cada mañana', 'Circuito sauna de cedro reservado', 'Servicio de anfitrión por WhatsApp'],
        en: ['Private breakfast served at the house daily', 'Reserved cedar sauna circuit', 'Dedicated host via WhatsApp']
      },
      images: [
        'https://images.unsplash.com/photo-1697807713050-b0e7d00956a2?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1664369210144-90e51ddbbc30?auto=format&fit=crop&w=1280&h=800&q=80',
        'https://images.unsplash.com/photo-1713270232684-b63930585172?auto=format&fit=crop&w=1280&h=800&q=80'
      ],
      fallbackImage: 'https://images.unsplash.com/photo-1664369210144-90e51ddbbc30?auto=format&fit=crop&w=1280&h=800&q=80',
      unavailableOffsets: [1, 7, 14, 15, 27, 28]
    }
  ],

  experiences: [
    {
      id: 'sauna-pozas',
      category: 'bienestar',
      priceUSD: 65,
      perUnit: { es: 'por pareja · 75\u00A0min', en: 'per couple · 75\u00A0min' },
      duration: { es: '75 min', en: '75 min' },
      schedule: { es: '09:00 – 19:00', en: '09:00 – 19:00' },
      title: { es: 'Circuito Sauna de Cedro & Agua Fría', en: 'Cedar Sauna & Cold Plunge Circuit' },
      summary: {
        es: 'Vapor seco aromatizado con eucalipto de la finca, poza de inmersión alimentada por quebrada y té de poleo al salir.',
        en: 'Dry steam scented with estate eucalyptus, a spring-fed cold plunge pool, and warm mountain herbal tea afterwards.'
      },
      image: 'https://images.unsplash.com/photo-1657803778483-2b289d0f22c3?auto=format&fit=crop&w=1120&h=700&q=80'
    },
    {
      id: 'cena-fuego',
      category: 'gastronomia',
      priceUSD: 120,
      perUnit: { es: 'por pareja · 4\u00A0tiempos', en: 'per couple · 4\u00A0courses' },
      duration: { es: '2 h 30 min', en: '2 h 30 min' },
      schedule: { es: '19:30', en: '19:30' },
      title: { es: 'Cena Privada al Fuego de Leña', en: 'Private Wood-Fired Dinner' },
      summary: {
        es: 'Mesa vestida con velas de cera de abeja en su terraza o en el jardín nocturno. Menú de estación cocinado en brasa lenta con maridaje.',
        en: 'Beeswax-lit outdoor table set on your deck or beneath the pines. Seasonal four-course menu cooked over slow embers with wine pairing.'
      },
      image: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?auto=format&fit=crop&w=1120&h=700&q=80'
    },
    {
      id: 'velada-astronomica',
      category: 'aventura',
      priceUSD: 55,
      perUnit: { es: 'por pareja · guía\u00A0local', en: 'per couple · local\u00A0guide' },
      duration: { es: '90 min', en: '90 min' },
      schedule: { es: '20:45', en: '20:45' },
      title: { es: 'Velada Astronómica & Fogata de Altura', en: 'Stargazing & Highland Fire Pit' },
      summary: {
        es: 'Observación con telescopio de 8 pulgadas en el mirador sur, baja contaminación lumínica, chocolate amargo al cardamomo y mantas térmicas.',
        en: 'Guided viewing through an 8-inch telescope on the southern ridge, dark-sky corridor, spiced dark chocolate, and wool blankets.'
      },
      image: 'https://images.unsplash.com/photo-1537165256382-b2a485ca47e6?auto=format&fit=crop&w=1120&h=700&q=80'
    },
    {
      id: 'sendero-quebrada',
      category: 'aventura',
      priceUSD: 45,
      perUnit: { es: 'por pareja · 6\u00A0km', en: 'per couple · 6\u00A0km' },
      duration: { es: '2 h 45 min', en: '2 h 45 min' },
      schedule: { es: '06:45', en: '06:45' },
      title: { es: 'Sendero de la Quebrada & Aves', en: 'Creek Trail & Birdwatching Walk' },
      summary: {
        es: 'Recorrido interpretativo al amanecer por 28 hectáreas de bosque secundario junto a un guía ornitólogo. Incluye binoculares y termo de café.',
        en: 'Dawn walk across 28 hectares of secondary cloud forest led by an ornithologist guide. Binoculars and coffee thermos included.'
      },
      image: 'https://images.unsplash.com/photo-1681267152082-33b3236aaefd?auto=format&fit=crop&w=1120&h=700&q=80'
    },
    {
      id: 'masaje-botanico',
      category: 'bienestar',
      priceUSD: 85,
      perUnit: { es: 'por persona · 60\u00A0min', en: 'per guest · 60\u00A0min' },
      duration: { es: '60 min', en: '60 min' },
      schedule: { es: '10:00 – 18:00', en: '10:00 – 18:00' },
      title: { es: 'Masaje Botánico de Eucalipto', en: 'Botanical Eucalyptus Massage' },
      summary: {
        es: 'Terapia descontracturante con aceite tibio prensado en frío, compresas de romero y piedras lisas de río dentro del pabellón de madera.',
        en: 'Deep tissue therapy with warm cold-pressed oils, rosemary compresses, and smooth river stones inside the timber pavilion.'
      },
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1120&h=700&q=80'
    },
    {
      id: 'traslado-4x4',
      category: 'aventura',
      priceUSD: 95,
      perUnit: { es: 'por trayecto · hasta\u00A04\u00A0pax', en: 'one way · up\u00A0to\u00A04\u00A0guests' },
      duration: { es: '55 min', en: '55 min' },
      schedule: { es: 'A convenir', en: 'On demand' },
      title: { es: 'Traslado Privado 4x4 Aeropuerto', en: 'Private 4x4 Airport Transfer' },
      summary: {
        es: 'Recogida directa en camioneta doble tracción con conductor local acostumbrado a la vía verde de montaña y agua con gas en ruta.',
        en: 'Door-to-door pickup in a 4x4 SUV along the cloud-forest climb with a local driver and sparkling water on board.'
      },
      image: 'https://images.unsplash.com/photo-1644458729323-9a3b4f99b962?auto=format&fit=crop&w=1120&h=700&q=80'
    }
  ],

  estateHotspots: [
    {
      id: 'casa-madre',
      x: 420,
      y: 262,
      labelPos: 'below',
      elevation: '2.420 m',
      walkTime: { es: 'Punto cero', en: 'Base point' },
      label: { es: 'Casa Madre', en: 'Main House' },
      kind: { es: 'Recepción & Biblioteca', en: 'Reception & Library' },
      description: {
        es: 'Construcción de 1984 restaurada en tapia y ciprés. Aquí recibimos a cada huésped con aguapanela tibia, guardamos la biblioteca de montaña y encendemos la chimenea común a las cinco.',
        en: 'A restored 1984 rammed-earth and cypress farmhouse. Check-in happens here beside the hearth with hot herbal infusions and our highland book collection.'
      },
      image: 'https://images.unsplash.com/photo-1774612193273-96b6d25a64d7?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'scroll',
      actionTarget: '#el-lugar',
      actionLabel: { es: 'Conocer la historia', en: 'Read our story' }
    },
    {
      id: 'mesa-aliso',
      x: 525,
      y: 300,
      labelPos: 'below',
      elevation: '2.416 m',
      walkTime: { es: '2 min a pie', en: '2 min walk' },
      label: { es: 'La Mesa', en: 'The Table' },
      kind: { es: 'Comedor de Huerta', en: 'Garden Dining' },
      description: {
        es: 'Cocina abierta con horno de barro y mesas largas junto al ventanal. Trabajamos con lo que madura cada semana en la vereda.',
        en: 'Open kitchen with a clay wood oven and sunlit oak tables overlooking the valley. Menus follow each week’s harvest.'
      },
      image: 'https://images.unsplash.com/photo-1708077807506-def62f143796?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'scroll',
      actionTarget: '#mesa',
      actionLabel: { es: 'Ver carta estacional', en: 'View seasonal menu' }
    },
    {
      id: 'huerta',
      x: 615,
      y: 372,
      labelPos: 'below',
      elevation: '2.398 m',
      walkTime: { es: '4 min a pie', en: '4 min walk' },
      label: { es: 'Huerta Orgánica', en: 'Kitchen Garden' },
      kind: { es: 'Cultivo & Compost', en: 'Harvest & Compost' },
      description: {
        es: 'Bancales elevados de hierbas aromáticas, lechugas de hoja amarga, zanahorias moradas y colmenas que abastecen el desayuno diario.',
        en: 'Raised beds of mountain herbs, bitter greens, heirloom roots, and beehives supplying our morning table.'
      },
      image: 'https://images.unsplash.com/photo-1757838661170-186930ac95db?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'scroll',
      actionTarget: '#sostenibilidad',
      actionLabel: { es: 'Ver prácticas', en: 'Our practices' }
    },
    {
      id: 'sauna-bosque',
      x: 295,
      y: 368,
      labelPos: 'above',
      elevation: '2.382 m',
      walkTime: { es: '6 min a pie', en: '6 min walk' },
      label: { es: 'Sauna & Pozas', en: 'Sauna & Pools' },
      kind: { es: 'Circuito Termal', en: 'Thermal Circuit' },
      description: {
        es: 'Cabina de sauna en cedro rojo colgada junto a la quebrada. Dos pozas de piedra reciben agua fría directa de la montaña.',
        en: 'Red cedar sauna perched above the creek, paired with two cold-plunge stone pools fed directly by spring water.'
      },
      image: 'https://images.unsplash.com/photo-1736238846962-88ab6d49f5ee?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'scroll',
      actionTarget: '#experiencias',
      actionLabel: { es: 'Reservar circuito', en: 'Book circuit' }
    },
    {
      id: 'mirador-estrellas',
      x: 710,
      y: 138,
      labelPos: 'above',
      elevation: '2.478 m',
      walkTime: { es: '9 min subida', en: '9 min uphill' },
      label: { es: 'Mirador Sur', en: 'South Overlook' },
      kind: { es: 'Astronomía & Alba', en: 'Stargazing & Dawn' },
      description: {
        es: 'El punto más alto de la reserva. Despejado hacia el oriente para ver salir la niebla sobre el valle y hacia el sur para cielo nocturno.',
        en: 'The highest clearing on the reserve. Unobstructed views east for rising mist and south for dark-sky observing.'
      },
      image: 'https://images.unsplash.com/photo-1561207679-d77c9cbc86e7?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'scroll',
      actionTarget: '#experiencias',
      actionLabel: { es: 'Ver velada nocturna', en: 'See stargazing' }
    },
    {
      id: 'sector-domos',
      x: 205,
      y: 165,
      labelPos: 'above',
      elevation: '2.444 m',
      walkTime: { es: '5 min a pie', en: '5 min walk' },
      label: { es: 'R-01 Domo Niebla', en: 'R-01 Niebla Dome' },
      kind: { es: 'Refugio R-01 · 54 m²', en: 'Retreat R-01 · 54 m²' },
      description: {
        es: 'Emplazado en el claro noroccidental para recibir el último sol de la tarde entre pinos altos. Separado 45 metros de los demás refugios.',
        en: 'Set on a northwestern clearing to catch late afternoon light through tall pines, buffered by 45 meters of untouched trees.'
      },
      image: 'https://images.unsplash.com/photo-1432817495152-77aa949fb1e2?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'room',
      actionTarget: 'domo-niebla',
      actionLabel: { es: 'Ver Domo Niebla', en: 'View Niebla Dome' }
    },
    {
      id: 'sector-pabellon',
      x: 545,
      y: 170,
      labelPos: 'above',
      elevation: '2.435 m',
      walkTime: { es: '6 min a pie', en: '6 min walk' },
      label: { es: 'R-02 Pabellón Cedro', en: 'R-02 Cedro Pavilion' },
      kind: { es: 'Refugio R-02 · 68 m²', en: 'Retreat R-02 · 68 m²' },
      description: {
        es: 'Muros de vidrio en medio del cipresal. Su tina de cedro queda resguardada del viento por una ladera cubierta de helechos.',
        en: 'Glass-walled retreat among cypress trunks, with its cedar soaking tub sheltered by a fern-covered hillside.'
      },
      image: 'https://images.unsplash.com/photo-1645242075656-e4e435b7a5f5?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'room',
      actionTarget: 'pabellon-cedro',
      actionLabel: { es: 'Ver Pabellón Cedro', en: 'View Cedro Pavilion' }
    },
    {
      id: 'sector-refugio-aliso',
      x: 365,
      y: 138,
      labelPos: 'above',
      elevation: '2.448 m',
      walkTime: { es: '5 min a pie', en: '5 min walk' },
      label: { es: 'R-03 Refugio Aliso', en: 'R-03 Aliso Cabin' },
      kind: { es: 'Refugio R-03 · 82 m²', en: 'Retreat R-03 · 82 m²' },
      description: {
        es: 'Cabaña de madera de dos niveles en medio de un claro soleado, con acceso directo a la vereda para huéspedes que viajan con perro.',
        en: 'Two-level timber cabin in a sheltered clearing with direct trail access suited for guests traveling with a dog.'
      },
      image: 'https://images.unsplash.com/photo-1714410269010-0bef0e8aaa08?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'room',
      actionTarget: 'refugio-aliso',
      actionLabel: { es: 'Ver Refugio Aliso', en: 'View Aliso Cabin' }
    },
    {
      id: 'sector-casa-mirador',
      x: 745,
      y: 295,
      labelPos: 'below',
      elevation: '2.452 m',
      walkTime: { es: '8 min a pie', en: '8 min walk' },
      label: { es: 'R-04 Casa del Mirador', en: 'R-04 Mirador House' },
      kind: { es: 'Residencia R-04 · 124 m²', en: 'Residence R-04 · 124 m²' },
      description: {
        es: 'Nuestra propiedad más apartada, con vista abierta al cañón y sendero directo al mirador sur. Ideal para familias pequeñas o dos parejas.',
        en: 'Our most secluded house overlooking the canyon with a private spur to the overlook. Ideal for small families or two couples.'
      },
      image: 'https://images.unsplash.com/photo-1634212926610-d9202def3a21?auto=format&fit=crop&w=800&h=500&q=80',
      actionType: 'room',
      actionTarget: 'casa-del-mirador',
      actionLabel: { es: 'Ver Casa del Mirador', en: 'View Mirador House' }
    }
  ],

  dayTimeline: [
    {
      id: 'dawn',
      time: '06:30',
      label: { es: 'Niebla & café', en: 'Mist & coffee' },
      title: { es: 'El bosque amanece despacio', en: 'The forest wakes slowly' },
      copy: {
        es: 'A nueve grados afuera y veintidós junto al vidrio, el primer sonido es el agua de la quebrada. Llega a la puerta una cesta con pan de masa madre aún tibio, mantequilla batida y café de origen recién molido.',
        en: 'Nine degrees outside, twenty-two beside the glass. Your morning starts with creek water and a wooden basket at the door: warm sourdough, cultured butter, and freshly ground single-origin coffee.'
      },
      metric: { es: '9°C · humedad 82%', en: '9°C · 82% humidity' },
      image: 'https://images.unsplash.com/photo-1652067871299-0287c2bb881b?auto=format&fit=crop&w=1200&h=750&q=80'
    },
    {
      id: 'trail',
      time: '10:00',
      label: { es: 'Sendero', en: 'Trail' },
      title: { es: 'Bajo la copa de los alisos', en: 'Under the alder canopy' },
      copy: {
        es: 'Con botas prestadas en Casa Madre, el camino desciende hacia el corredor de musgos y orquídeas nativas. Solo piedra seca, aire frío y tres bancas de madera frente a la quebrada.',
        en: 'With boots borrowed from Casa Madre, the trail winds down into mosses and wild orchids. Only dry stone paths, crisp air, and three timber benches by the creek.'
      },
      metric: { es: '6 km · dificultad baja', en: '6 km · easy grade' },
      image: 'https://images.unsplash.com/photo-1592593210599-492c25d93ef9?auto=format&fit=crop&w=1200&h=750&q=80'
    },
    {
      id: 'lunch',
      time: '13:30',
      label: { es: 'La Mesa', en: 'The Table' },
      title: { es: 'Cosecha de la misma mañana', en: 'Harvested that morning' },
      copy: {
        es: 'En el comedor de ventanales abiertos salen platos cortos y precisos: trucha ahumada en madera de naranjo, zanahorias asadas con miel de bosque y vino blanco mineral bien frío.',
        en: 'Across the glass dining hall arrive direct, unhurried plates: trout smoked over orangewood, blistered carrots glazed with forest honey, and chilled mineral white wine.'
      },
      metric: { es: 'Km 0 · huerta propia', en: 'Zero-km garden' },
      image: 'https://images.unsplash.com/photo-1672984174312-bd153327150c?auto=format&fit=crop&w=1200&h=750&q=80'
    },
    {
      id: 'thermal',
      time: '17:45',
      label: { es: 'Sauna & agua', en: 'Sauna & bath' },
      title: { es: 'El contraste del cedro', en: 'Heat, cedar, and cold water' },
      copy: {
        es: 'Cuando baja la temperatura y el cielo vira al azul pizarra, encendemos la estufa del sauna y las tinas exteriores. Vapor de eucalipto, pausa en el deck y regreso lento antes de anochecer.',
        en: 'As light drops to slate blue, the sauna stove and outdoor tubs reach full heat. Eucalyptus steam, cold spring water, and a quiet walk back beneath the lanterns.'
      },
      metric: { es: 'Sauna 80°C · poza 11°C', en: 'Sauna 80°C · plunge 11°C' },
      image: 'https://images.unsplash.com/photo-1648598074688-827c4fb127f6?auto=format&fit=crop&w=1200&h=750&q=80'
    },
    {
      id: 'night',
      time: '21:15',
      label: { es: 'Fogata', en: 'Fire pit' },
      title: { es: 'Cielo despejado sobre el valle', en: 'Clear skies over the ridge' },
      copy: {
        es: 'Apagamos las luces de sendero a las diez y media. Alrededor del fuego de roble queda el chasquido de la brasa, una manta gruesa sobre las rodillas y el cielo despejado de la cordillera.',
        en: 'Path lanterns dim at half past ten. Around the oak fire stays only the crackle of embers, wool across your knees, and an unlit sky stretched from ridge to ridge.'
      },
      metric: { es: 'Cielo Bortle 3 · descanso 22:30', en: 'Bortle 3 sky · quiet 22:30' },
      image: 'https://images.unsplash.com/photo-1702750722257-6bc38db1267a?auto=format&fit=crop&w=1200&h=750&q=80'
    }
  ],

  menuTabs: {
    desayuno: {
      label: { es: 'Desayuno de Montaña', en: 'Mountain Breakfast' },
      hours: '07:00 – 11:00',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&h=750&q=80',
      caption: {
        es: 'Panadería fermentada 36 horas en horno de piedra.',
        en: 'Sourdough naturally fermented for 36 hours in our stone oven.'
      },
      items: [
        {
          name: { es: 'Hogaza de masa madre y mantequilla batida', en: 'Country sourdough & cultured butter' },
          desc: { es: 'Sal en escamas de Manaure, mermelada de mora silvestre y cuajada fresca de vereda.', en: 'Flaky sea salt, wild blackberry jam, and fresh farmhouse curd.' },
          tag: { es: 'Incluido', en: 'Included' }
        },
        {
          name: { es: 'Huevos de pastoreo en cazuela de hierro', en: 'Pasture-raised eggs in cast iron' },
          desc: { es: 'Sofreídos con cebolla larga asada, espinaca de la huerta y queso madurado de cabra.', en: 'Soft-baked with charred scallions, garden spinach, and aged goat cheese.' },
          tag: { es: 'Vegetariano', en: 'Vegetarian' }
        },
        {
          name: { es: 'Arepa de maíz pelado y queso campesino', en: 'Stone-ground corn cake & farm cheese' },
          desc: { es: 'Molida en casa cada mañana, asada a la plancha con aceite de aguacate y hogao suave.', en: 'Freshly ground each morning and griddled with avocado oil and mild tomato sofrito.' },
          tag: { es: 'Sin gluten', en: 'Gluten-free' }
        },
        {
          name: { es: 'Fruta de clima frío y yogur griego', en: 'Highland fruit & thick yogurt' },
          desc: { es: 'Feijoa, uchuva, granola tostada con nuez pecana y miel cruda de nuestros apiarios.', en: 'Feijoa, goldenberry, toasted pecan granola, and raw estate honey.' },
          tag: { es: 'Huerta', en: 'Garden' }
        }
      ]
    },
    almuerzo: {
      label: { es: 'Almuerzo de Huerta', en: 'Garden Lunch' },
      hours: '12:30 – 15:30',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&h=750&q=80',
      caption: {
        es: 'Vegetales cosechados dos horas antes del servicio.',
        en: 'Greens and roots pulled from the soil two hours before lunch.'
      },
      items: [
        {
          name: { es: 'Crema tibia de ahuyama ahumada', en: 'Smoked squash velouté' },
          desc: { es: 'Caldo de vegetales rostizados, semillas de calabaza al comino y aceite de albahaca.', en: 'Roasted vegetable broth, cumin-toasted pepitas, and green basil oil.' },
          tag: { es: 'Vegano', en: 'Vegan' }
        },
        {
          name: { es: 'Trucha arcoíris al horno de leña', en: 'Wood-oven rainbow trout' },
          desc: { es: 'Pesca del día marinada en eneldo y limón mandarino, con papa criolla aplastada.', en: 'Local trout with dill and mandarin lime, served beside crushed golden potatoes.' },
          tag: { es: 'Local', en: 'Local' }
        },
        {
          name: { es: 'Ensalada tibia de raíces y queso azul', en: 'Warm root salad & blue cheese' },
          desc: { es: 'Zanahorias moradas, remolacha dorada, hojas amargas, pera pochada y vinagreta de jerez.', en: 'Purple carrots, golden beet, bitter leaves, poached pear, and sherry vinaigrette.' },
          tag: { es: 'Vegetariano', en: 'Vegetarian' }
        },
        {
          name: { es: 'Sándwich abierto de hongos ostra', en: 'Open-faced oyster mushroom tartine' },
          desc: { es: 'Setas cultivadas en tronco salteadas en tomillo, crema de coliflor y pan rústico tostado.', en: 'Log-grown mushrooms sautéed with thyme, cauliflower cream, and charred country bread.' },
          tag: { es: 'Estacional', en: 'Seasonal' }
        }
      ]
    },
    cena: {
      label: { es: 'Cena al Fuego', en: 'Fire-Cooked Dinner' },
      hours: '18:30 – 21:30',
      image: 'https://images.unsplash.com/photo-1690983322857-0811d47fedfc?auto=format&fit=crop&w=1000&h=750&q=80',
      caption: {
        es: 'Brasa lenta de roble y cocciones sin prisa.',
        en: 'Slow oak embers and unhurried evening cooking.'
      },
      items: [
        {
          name: { es: 'Bife de lomo a la brasa lenta', en: 'Slow-ember beef tenderloin' },
          desc: { es: 'Sellado sobre leña de encino, puré de arracacha tostada y reducción de vino tinto.', en: 'Seared over oak coals with roasted arracacha purée and dry red wine jus.' },
          tag: { es: 'Firma', en: 'Signature' }
        },
        {
          name: { es: 'Risotto de cebada y trufa de monte', en: 'Barley risotto & forest mushrooms' },
          desc: { es: 'Cebada perlada cocinada en caldo de setas secas, queso parmesano 24 meses y salvia crocante.', en: 'Pearl barley finished in wild mushroom stock, 24-month parmesan, and crisp sage.' },
          tag: { es: 'Vegetariano', en: 'Vegetarian' }
        },
        {
          name: { es: 'Pesca blanca envuelta en hoja de bijao', en: 'White fish wrapped in bijao leaf' },
          desc: { es: 'Vapor aromático con leche de coco ligera, jengibre fresco y arroz integral salteado.', en: 'Steamed with light coconut broth, fresh ginger, and nutty brown rice.' },
          tag: { es: 'Sin gluten', en: 'Gluten-free' }
        },
        {
          name: { es: 'Tarta tibia de chocolate 70% y romero', en: 'Warm 70% cacao & rosemary tart' },
          desc: { es: 'Cacao fino de aroma, helado artesanal de leche fresca y escamas de sal marina.', en: 'Single-estate cacao, churned sweet-cream gelato, and flaky sea salt.' },
          tag: { es: 'Postre', en: 'Dessert' }
        }
      ]
    },
    cava: {
      label: { es: 'Cava & Botánica', en: 'Cellar & Botanicals' },
      hours: '16:00 – 22:30',
      image: 'https://images.unsplash.com/photo-1557918630-5753f944dc6c?auto=format&fit=crop&w=1000&h=750&q=80',
      caption: {
        es: 'Vinos de baja intervención e infusiones cosechadas al borde del sendero.',
        en: 'Low-intervention wines and wild infusions gathered along the path.'
      },
      items: [
        {
          name: { es: 'Infusión de poleo, jengibre y cáscara de naranja', en: 'Mountain mint, ginger & orange peel' },
          desc: { es: 'Servida en tetera de hierro para dos. Ideal antes o después de la fogata.', en: 'Steeped in a cast-iron pot for two before or after the fire pit.' },
          tag: { es: 'Sin alcohol', en: 'Zero-proof' }
        },
        {
          name: { es: 'Pinot Noir de altura · Valle de Uco', en: 'High-altitude Pinot Noir · Uco Valley' },
          desc: { es: 'Fruta roja limpia, paso mineral y acidez fresca para las noches frías.', en: 'Bright red fruit, stony finish, and crisp acidity for chilly nights.' },
          tag: { es: 'Copa / Botella', en: 'Glass / Bottle' }
        },
        {
          name: { es: 'Negroni de bosque con romero ahumado', en: 'Smoked rosemary forest Negroni' },
          desc: { es: 'Ginebra botánica, vermut rojo artesanal y humo ligero de ramita de pino.', en: 'Botanical gin, small-batch sweet vermouth, kissed with pine smoke.' },
          tag: { es: 'Coctel', en: 'Cocktail' }
        },
        {
          name: { es: 'Kombucha seca de sauco y cardamomo', en: 'Dry elderflower & cardamom kombucha' },
          desc: { es: 'Fermentada en lotes pequeños en nuestra despensa con agua de nacimiento.', en: 'Small-batch pantry ferment made with spring water and wild elderflower.' },
          tag: { es: 'Casa', en: 'House-made' }
        }
      ]
    }
  },

  gallery: [
    {
      id: 'g1',
      category: 'naturaleza',
      span: 'wide',
      image: 'https://images.unsplash.com/photo-1494376877685-d3d2559d4f82?auto=format&fit=crop&w=1400&h=780&q=80',
      caption: { es: 'Niebla matinal sobre la ladera oriental a las 06:40.', en: 'Morning fog drifting across the eastern ridge at 06:40.' }
    },
    {
      id: 'g2',
      category: 'refugios',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1723663561534-9b129f182785?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Estructura de madera rodeada de pinos altos.', en: 'Timber cabin framed by tall pines.' }
    },
    {
      id: 'g3',
      category: 'bienestar',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1736238846672-eff04aa9054e?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Deck exterior junto al sauna al caer la tarde.', en: 'Outdoor deck beside the sauna at dusk.' }
    },
    {
      id: 'g4',
      category: 'mesa',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1638366173899-d94a70a10c9d?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Vino tinto y luz de vela sobre madera maciza.', en: 'Red wine and candlelight over solid oak.' }
    },
    {
      id: 'g5',
      category: 'refugios',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1583949465431-df3a60213db2?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Dormitorio de madera curada con vista al bosque.', en: 'Warm timber bedroom looking out to the trees.' }
    },
    {
      id: 'g6',
      category: 'naturaleza',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1776961649569-fdcc17de924a?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Quebrada y vegetación húmeda en el sector bajo.', en: 'Forest creek and mossy banks along the lower loop.' }
    },
    {
      id: 'g7',
      category: 'mesa',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1707578888359-b7a9e89e5839?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Café filtrado a mano cada mañana en la finca.', en: 'Hand-poured coffee brewed each morning on site.' }
    },
    {
      id: 'g8',
      category: 'naturaleza',
      span: 'normal',
      image: 'https://images.unsplash.com/photo-1663044041892-1d3f9d3dbf14?auto=format&fit=crop&w=960&h=720&q=80',
      caption: { es: 'Fogata nocturna bajo cielo despejado en el mirador.', en: 'Night campfire beneath clear skies at the ridge.' }
    }
  ],

  reviews: [
    {
      author: 'Julián Ocampo y Sara Mejía',
      origin: { es: 'Bogotá · Pabellón Cedro', en: 'Bogotá · Cedro Pavilion' },
      date: { es: 'Noviembre 2026', en: 'November 2026' },
      quote: {
        es: 'No pusimos alarma en tres días. El agua de la quebrada, el pan todavía caliente en la puerta a las ocho y no tener pantallas en el cuarto hicieron que el fin de semana rindiera el doble.',
        en: 'We never set an alarm for three days. The creek outside, warm bread left on the porch at eight, and no screens inside made the weekend stretch much further.'
      }
    },
    {
      author: 'Lina María Salazar',
      origin: { es: 'Medellín · Refugio Aliso', en: 'Medellín · Aliso Cabin' },
      date: { es: 'Agosto 2026', en: 'August 2026' },
      quote: {
        es: 'Viajamos con nuestro criollo y cuesta encontrar sitios cuidados que reciban perros sin improvisar. Aquí había cama de lona, toalla seca y un sendero tranquilo junto a la cabaña.',
        en: 'We travel with our rescue dog and rarely find thoughtful hotels that truly welcome pets. Here he had a canvas bed, drying towel, and a quiet forest path outside the cabin.'
      }
    },
    {
      author: 'Beatriz y Klaus Weber',
      origin: { es: 'Pereira · Pabellón Cedro', en: 'Pereira · Cedro Pavilion' },
      date: { es: 'Junio 2026', en: 'June 2026' },
      quote: {
        es: 'Lo mejor fue la trucha ahumada del almuerzo y llegar al sauna justo antes de que cayera la lluvia. Todo funciona con calma y la atención por WhatsApp resuelve sin invadir.',
        en: 'The highlight was the smoked trout at lunch and stepping into the cedar sauna just before the rain rolled in. Everything runs calmly and the host team stays attentive without hovering.'
      }
    },
    {
      author: 'Tomás Arango',
      origin: { es: 'Cali · Domo Niebla', en: 'Cali · Niebla Dome' },
      date: { es: 'Marzo 2026', en: 'March 2026' },
      quote: {
        es: 'Fuimos por cumpleaños pensando en pasar frío y nos sorprendió lo bien sellado que está el domo. Cuando despejó cerca de las diez sacamos el telescopio y la fogata ya estaba lista.',
        en: 'We booked for a birthday expecting chilly nights, yet the dome stayed genuinely warm. When clouds broke near ten, we took out the telescope beside a ready fire.'
      }
    }
  ],

  faqs: [
    {
      q: { es: '¿Cómo es la vía de acceso? ¿Necesito vehículo 4x4?', en: 'How is the road access? Do I need a 4x4?' },
      a: {
        es: 'Los primeros 4,2 km desde la carretera principal están pavimentados. Los últimos 2,2 km son en placa huella y afirmado compacto, transitables para cualquier automóvil en temporada seca y con mayor comodidad en camioneta si llueve fuerte. También ofrecemos traslado privado 4x4 desde el aeropuerto.',
        en: 'The first 4.2 km from the main highway are paved. The final 2.2 km are compacted stone track, passable by standard cars in dry weather; an SUV is more comfortable after heavy rain. We also offer private 4x4 airport transfers.'
      }
    },
    {
      q: { es: '¿Cuáles son los horarios de check-in y check-out?', en: 'What are check-in and check-out times?' },
      a: {
        es: 'El ingreso es a partir de las 15:00 y la salida hasta las 12:00. Si llega antes o desea disfrutar el sendero o el comedor después del mediodía, puede dejar su equipaje en Casa Madre sin costo adicional.',
        en: 'Check-in begins at 15:00 and check-out is at 12:00. Early arrivals and late departures are welcome to store luggage at Casa Madre and enjoy the trails or dining hall.'
      }
    },
    {
      q: { es: '¿Aceptan mascotas en todos los refugios?', en: 'Are pets welcome in all retreats?' },
      a: {
        es: 'Recibimos perros de compañía en Refugio Aliso y Casa del Mirador, sin límite rígido de tamaño pero con previa notificación en la reserva. El suplemento de limpieza botánica es único por estadía e incluye cama, cuencos y toalla de secado.',
        en: 'Dogs are welcome in Aliso Cabin and Mirador House with advance notice. A one-time botanical cleaning note applies and includes a dog bed, stoneware bowls, and drying towel.'
      }
    },
    {
      q: { es: '¿Hay señal celular e internet Wi-Fi?', en: 'Is there cell service and Wi-Fi?' },
      a: {
        es: 'Todos los refugios cuentan con Wi-Fi por fibra óptica estable para videollamadas o trabajo remoto ligero. La señal móvil convencional es intermitente en la quebrada; recomendamos descargar el mapa offline antes de subir.',
        en: 'All retreats have reliable fiber-optic Wi-Fi suited for remote calls or light work. Cellular signal fades along the creek; we suggest downloading offline directions before climbing.'
      }
    },
    {
      q: { es: '¿El desayuno está incluido en la tarifa?', en: 'Is breakfast included in the nightly rate?' },
      a: {
        es: 'Sí, todas las noches incluyen desayuno de montaña servido entre 07:00 y 11:00 en La Mesa o entregado en cesta térmica en la puerta de su refugio sin recargo. También atendemos opciones vegetarianas, veganas y sin gluten.',
        en: 'Yes, every stay includes mountain breakfast between 07:00 and 11:00 at La Mesa or delivered in a basket to your porch at no extra cost. Vegetarian, vegan, and gluten-free requests are gladly handled.'
      }
    },
    {
      q: { es: '¿Qué política de cancelación y cambios manejan?', en: 'What is your cancellation policy?' },
      a: {
        es: 'Puede reprogramar sin costo hasta 7 días antes del check-in. Las cancelaciones entre 7 y 14 días previos conservan el 100% del anticipo como saldo a favor por 12 meses. Con más de 14 días de anticipación reembolsamos el depósito íntegro.',
        en: 'Dates can be changed free of charge up to 7 days prior to arrival. Cancellations between 7 and 14 days retain 100% of the deposit as a 12-month credit. Over 14 days prior, deposits are fully refunded.'
      }
    },
    {
      q: { es: '¿El lugar es apto para niños?', en: 'Are children welcome?' },
      a: {
        es: 'Domo Niebla y Pabellón Cedro están diseñados exclusivamente para parejas adultas para cuidar la calma del sector norte. Refugio Aliso y Casa del Mirador reciben familias con niños mayores de 6 años.',
        en: 'Niebla Dome and Cedro Pavilion are reserved for adults to keep the northern ridge peaceful. Aliso Cabin and Mirador House welcome families with children aged 6 and older.'
      }
    }
  ],

  packingGuide: {
    seasons: [
      {
        label: { es: 'Temporada seca (Dic – Mar · Jul – Ago)', en: 'Dry season (Dec – Mar · Jul – Aug)' },
        temp: '10°C – 21°C',
        note: {
          es: 'Mañanas nítidas, sol suave al mediodía y cielos despejados ideales para el telescopio. Las noches bajan rápidamente después de las 18:30.',
          en: 'Crisp mornings, mild sun at midday, and clear night skies suited for stargazing. Temperatures drop quickly after 18:30.'
        }
      },
      {
        label: { es: 'Temporada de niebla (Abr – Jun · Sep – Nov)', en: 'Mist season (Apr – Jun · Sep – Nov)' },
        temp: '9°C – 18°C',
        note: {
          es: 'Bosque más verde, quebrada caudalosa y nubes bajas que cruzan el deck. Recomendamos chaqueta impermeable ligera.',
          en: 'Lush greenery, fuller creeks, and low clouds drifting across the deck. A light waterproof shell is recommended.'
        }
      }
    ],
    essentials: {
      es: [
        'Botas de caminata o tenis con buen agarre (prestamos botas de caucho en recepción)',
        'Chaqueta rompevientos e impermeable transpirable',
        'Suéter térmico o primera capa para la fogata nocturna',
        'Traje de baño para la tina exterior y el sauna de cedro',
        'Gorra y protector solar (la radiación a 2.420 m engaña en días nublados)',
        'Medias gruesas de lana para estar descalzo dentro del refugio'
      ],
      en: [
        'Trail shoes with solid grip (rubber rain boots are available to borrow)',
        'Breathable windproof and waterproof jacket',
        'Warm mid-layer or wool sweater for evening fire pits',
        'Swimwear for the outdoor soaking tub and cedar sauna',
        'Sun hat and sunscreen (UV at 2,420 m is strong even on overcast days)',
        'Thick wool socks for relaxing barefoot inside your retreat'
      ]
    },
    provided: {
      es: ['Batas de algodón pesado y sandalias de descanso', 'Sombrillas amplias de madera en cada deck', 'Secador de cabello y jabones botánicos biodegradables', 'Linternas de mano recargables para el sendero nocturno'],
      en: ['Heavy cotton robes and indoor slippers', 'Large timber umbrellas on every deck', 'Hair dryer and biodegradable botanical toiletries', 'Rechargeable hand lanterns for night walks']
    }
  },

  legalContent: {
    cancellation: {
      title: { es: 'Política de Reservas y Cancelaciones', en: 'Booking & Cancellation Policy' },
      body: {
        es: [
          'La reserva se confirma mediante un anticipo equivalente al 30% del valor total de la estadía. El 70% restante se cancela al momento del registro en Casa Madre o mediante enlace seguro 48 horas antes del ingreso.',
          'Cambios de fecha sin penalidad: permitidos una sola vez avisando al menos 7 días calendario antes de la fecha de llegada, sujeto a disponibilidad y ajuste de tarifa de temporada si aplica.',
          'Cancelaciones con más de 14 días de anticipación: devolución del 100% del anticipo descontando únicamente comisiones bancarias si existen.',
          'Cancelaciones entre 7 y 14 días antes del ingreso: el anticipo se convierte en saldo a favor transferible durante 12 meses.',
          'Cancelaciones con menos de 7 días de anticipación o no presentación (no-show): el anticipo no es reembolsable.'
        ],
        en: [
          'Reservations are confirmed with a 30% deposit of the total stay. The remaining 70% is settled upon check-in at Casa Madre or via secure link 48 hours prior to arrival.',
          'Free date changes: permitted once when requested at least 7 calendar days before arrival, subject to availability and seasonal rate differences if applicable.',
          'Cancellations over 14 days prior: 100% refund of the deposit minus any external bank fees.',
          'Cancellations between 7 and 14 days prior: the deposit converts into a transferable 12-month credit.',
          'Cancellations under 7 days or no-shows: deposits are non-refundable.'
        ]
      }
    },
    privacy: {
      title: { es: 'Aviso de Privacidad y Uso Demostrativo', en: 'Privacy Notice & Demo Terms' },
      body: {
        es: [
          'Este sitio web es una demo de portafolio diseñada por CreativStudio para hoteles boutique y proyectos de glamping.',
          'Los datos introducidos en el simulador de reservas, el configurador de bonos de regalo y el formulario de boletín permanecen únicamente en su navegador local (sin transmisión a servidores externos ni cobros bancarios reales).',
          'En un entorno productivo, este formulario se conecta de manera segura al PMS/motor de reservas del alojamiento (Cloudbeds, Little Hotelier, Amenitiz o pasarela Wompi / Stripe) cumpliendo con la normativa local de protección de datos.'
        ],
        en: [
          'This website is a portfolio demo designed by CreativStudio for boutique hotels and luxury glamping properties.',
          'Information entered in the booking flow, gift voucher configurator, and newsletter signup stays strictly in your local browser—no data is transmitted to external servers and no real payments are processed.',
          'In production deployment, these forms wire directly into your property management system or payment gateway (Cloudbeds, Little Hotelier, Amenitiz, Stripe, or local processors) under regional data-protection compliance.'
        ]
      }
    },
    sustainability: {
      title: { es: 'Carta de Conservación y Sostenibilidad', en: 'Conservation & Sustainability Charter' },
      body: {
        es: [
          'Energía: contamos con paneles solares en zonas comunes y el techo técnico de Casa Madre, apoyados con bancos de baterías de bajo ruido.',
          'Agua: captamos agua de lluvia para riego de huerta y filtramos el agua gris mediante humedales artificiales sembrados con juncos nativos antes de su retorno al terreno.',
          'Reforestación: por cada reserva confirmada plantamos un aliso o roble nativo dentro del corredor biológico de la vereda en jornada semestral con vecinos del sector.',
          'Economía local: compramos hortalizas, quesos, trucha y panadería de masa madre directamente a fincas y talleres vecinos de la vereda.'
        ],
        en: [
          'Energy: rooftop solar panels power our shared spaces and service building, supported by quiet battery storage.',
          'Water: rainwater feeds our kitchen garden, and greywater passes through constructed reed wetlands before returning cleanly to the watershed.',
          'Reforestation: for every completed stay we plant one native alder or oak tree in the local biological corridor alongside neighboring farmers.',
          'Local economy: vegetables, cheeses, trout, and sourdough inputs are bought directly from neighboring highland farms and bakeries.'
        ]
      }
    }
  }
};
