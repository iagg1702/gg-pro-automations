(function () {
  "use strict";

  // Número del bot demo / contacto (formato wa.me: solo dígitos, con código de país).
  var WHATSAPP_NUMBER = "15556318238";

  var translations = {
    es: {
      "meta.title": "GG Pro Automations — Agencia de automatización en República Dominicana",
      "meta.description": "Agencia de automatización en República Dominicana: landings, bots de WhatsApp e Instagram, correos automáticos y sistemas a la medida de tu negocio.",
      "wa.demo": "Hola, quiero probar el bot de GG Pro Automations",
      "wa.contact": "Hola, me interesa automatizar mi negocio",
      "wa.pain1": "Hola, no contesto a tiempo y se me van clientes. Me interesa un bot que responda y agende.",
      "wa.pain2": "Hola, quiero que mis clientes vuelvan. Me interesan los recordatorios y el seguimiento automático.",
      "wa.pain3": "Hola, me interesa una página web para mi negocio conectada a WhatsApp.",
      "wa.pain4": "Hola, tengo un proceso que hago a mano y quiero automatizarlo.",
      "wa.niche1": "Hola, quiero un bot de WhatsApp para mi barbería.",
      "wa.niche2": "Hola, quiero un bot de WhatsApp para mi salón de belleza.",
      "wa.niche3": "Hola, quiero un bot de WhatsApp para mi consultorio.",
      "wa.niche4": "Hola, quiero un bot de WhatsApp para mi oficina de abogados.",
      "wa.planLanding": "Hola, me interesa la Landing. ¿Me explican las dos opciones (pago único o con dominio y hosting incluidos)?",
      "wa.planBot": "Hola, me interesa el Bot de WhatsApp (RD$3,900/mes).",
      "wa.planIg": "Hola, me interesa el Bot de Instagram (RD$2,900/mes).",
      "wa.quote": "Hola, quiero cotizar una automatización para mi negocio. Les cuento mi caso:",

      "skip": "Saltar al contenido",
      "nav.demo": "Probar demo",
      "nav.pricing": "Precios",

      "hero.eyebrow": "Agencia de automatización · República Dominicana",
      "hero.title": "Tu negocio atiende, agenda y vende. Solo.",
      "hero.lead": "Landings, bots de WhatsApp e Instagram, correos automáticos y bots internos para tu equipo. Revisamos tu caso y armamos la solución a tu medida.",
      "hero.cta": "Ver precios",
      "hero.cta2": "Hablar con nosotros",
      "hero.trust.1": "Soluciones a tu medida",
      "hero.trust.2": "Lo configuramos por ti",
      "hero.trust.3": "Precio fijo en landings y bots",

      "chat.name": "Barbería (ejemplo)",
      "chat.status": "en línea · responde al instante",
      "chat.1": "Klk, ¿tienen turno mañana para un corte?",
      "chat.2": "¡Claro! Mañana tengo 10:00 a.m., 2:30 p.m. o 5:00 p.m. con Luis. ¿Cuál te queda mejor?",
      "chat.3": "La de las 5",
      "chat.4": "Listo ✅ Corte mañana a las 5:00 p.m. con Luis. Te escribo un recordatorio una hora antes.",
      "chat.caption": "Ejemplo de una conversación con un bot de GG Pro",

      "pain.title": "¿Dónde te duele?",
      "pain.lead": "Elige lo que te pasa y te decimos cómo lo resolvemos. Toca una opción y nos escribes directo por WhatsApp.",
      "pain.go": "Quiero esto →",
      "pain.1.q": "“No contesto a tiempo y el cliente se va con otro.”",
      "pain.1.f": "Bot que responde 24/7 en WhatsApp e Instagram y agenda solo.",
      "pain.2.q": "“El cliente viene una vez y no vuelve.”",
      "pain.2.f": "Recordatorios y seguimiento automático para la próxima cita o compra.",
      "pain.3.q": "“No tengo página web, o la que tengo no me trae clientes.”",
      "pain.3.f": "Página web sencilla, rápida y conectada a tu WhatsApp.",
      "pain.4.q": "“Hago a mano algo que me quita horas cada semana.”",
      "pain.4.f": "Automatización a medida para ese proceso: hojas, correos, avisos, reportes.",
      "services.title": "Lo que automatizamos",
      "s.1.t": "Landings",
      "s.1.d": "Una página clara y rápida que explica lo que vendes y lleva al cliente directo a tu WhatsApp.",
      "s.2.t": "Bots de WhatsApp",
      "s.2.d": "Responden al instante, agendan con tu disponibilidad real, recuerdan citas y dan seguimiento.",
      "s.3.t": "Bots de Instagram",
      "s.3.d": "Contestan los mensajes directos y los comentarios, y llevan al cliente a comprar o agendar.",
      "s.4.t": "Correos automáticos",
      "s.4.d": "Bienvenidas, confirmaciones, cobros y seguimientos que salen solos en el momento justo.",
      "s.5.t": "Bots internos",
      "s.5.d": "Asistentes para un área de tu empresa: ventas, cobros, inventario, recursos humanos o atención.",
      "s.6.t": "Soluciones a medida",
      "s.6.d": "¿Un proceso que ninguna herramienta resuelve? Lo revisamos y lo automatizamos para ti.",

      "how.title": "Cómo funciona",
      "how.1.t": "Nos cuentas tu caso",
      "how.1.d": "Por WhatsApp o en una llamada corta: cómo trabajas, qué te quita tiempo y dónde se te van los clientes.",
      "how.2.t": "Te proponemos la solución",
      "how.2.d": "Qué vamos a automatizar, cuánto cuesta y cuándo queda listo. Sin sorpresas.",
      "how.3.t": "Lo dejamos funcionando",
      "how.3.d": "Lo construimos, lo probamos con tus casos reales y lo seguimos ajustando contigo.",

      "features.title": "Lo que hace un bot de WhatsApp de GG Pro",
      "f.1.t": "Agenda con disponibilidad real",
      "f.1.d": "Revisa el horario de cada profesional, sus días libres y las citas existentes. Sin dobles reservas.",
      "f.2.t": "Confirmaciones y recordatorios",
      "f.2.d": "Menos citas olvidadas: el cliente recibe la confirmación y un aviso antes de su cita.",
      "f.3.t": "Reprogramar y cancelar",
      "f.3.d": "Todo desde el mismo chat, sin llamadas ni idas y vueltas.",
      "f.4.t": "Seguimiento para que vuelvan",
      "f.4.d": "Mensajes a tiempo para el próximo corte, control, servicio o mantenimiento.",
      "f.5.t": "Presencial, llamada o videollamada",
      "f.5.d": "Cada profesional decide cómo atiende. Un QR por negocio o por persona.",
      "f.6.t": "Te avisa cuando hace falta una persona",
      "f.6.d": "Si el cliente pide hablar contigo o es algo urgente, el bot te pasa la conversación.",
      "pricing.title": "Precios claros",
      "pricing.lead": "Landings y bots tienen precio fijo. Todo lo demás lo cotizamos después de revisar tu caso, con precio cerrado antes de empezar.",
      "price.once": "pago único",
      "price.month": "/mes",
      "plan.badge": "Más pedido",
      "plan.cta": "Lo quiero",
      "plan.landing.t": "Landing",
      "plan.landing.for": "Para tener presencia y recibir clientes por WhatsApp.",
      "plan.landing.1": "Página de una sección, adaptada al celular",
      "plan.landing.2": "Botón y código QR a tu WhatsApp",
      "plan.landing.3": "En español e inglés si lo necesitas",
      "plan.landing.setup": "La preparamos y la publicamos en tu dominio y tu hosting.",
      "plan.landing.hosted.t": "O con todo incluido",
      "plan.landing.hosted.d": "Dominio .com, hosting, certificado de seguridad (https) y 1 cambio al mes. Tú no te ocupas de nada.",
      "plan.bot.t": "Bot de WhatsApp",
      "plan.bot.for": "Para atender y agendar sin estar pegado al teléfono.",
      "plan.bot.setup": "+ RD$14,900 de instalación (pago único)",
      "plan.bot.1": "Responde 24/7 con la información de tu negocio",
      "plan.bot.2": "Agenda, reprograma y cancela con tu disponibilidad real",
      "plan.bot.3": "Confirmaciones y recordatorios de citas",
      "plan.bot.4": "Te pasa la conversación cuando hace falta",
      "plan.bot.5": "Ajustes y soporte incluidos cada mes",
      "plan.cap": "Hasta 1,000 conversaciones al mes",
      "plan.more": "Ver detalles",
      "s.more": "Ver más →",
      "plan.ig.t": "Bot de Instagram",
      "plan.ig.for": "Para no dejar mensajes directos sin contestar.",
      "plan.ig.setup": "+ RD$9,900 de instalación (pago único)",
      "plan.ig.1": "Contesta mensajes directos 24/7",
      "plan.ig.2": "Responde preguntas de precios, horarios y ubicación",
      "plan.ig.3": "Lleva al cliente a tu WhatsApp o a agendar",
      "plan.ig.4": "Ajustes y soporte incluidos cada mes",
      "quote.t": "Correos automáticos, bots internos y soluciones a medida",
      "quote.d": "Cada empresa trabaja distinto. Nos cuentas tu caso, lo revisamos y te damos un precio cerrado antes de empezar.",
      "quote.cta": "Pedir cotización",
      "pricing.note": "Precios en pesos dominicanos. Una conversación es el chat con un cliente durante un día; si pasas de 1,000 al mes, te avisamos y ajustamos el plan. Los mensajes de plantilla de WhatsApp (recordatorios fuera de la ventana de 24 h) se cobran aparte según la tarifa de Meta.",

      "niches.title": "Hecho para negocios de servicio",
      "niches.lead": "Toca tu tipo de negocio y te contamos cómo quedaría el tuyo.",
      "niches.1": "Barberías",
      "niches.2": "Salones de belleza",
      "niches.3": "Consultorios médicos",
      "niches.4": "Oficinas de abogados",
      "niches.more": "¿El tuyo no está? Escríbenos",

      "fit.title": "¿Es para ti?",
      "fit.yes.t": "Es para ti si…",
      "fit.yes.1": "Recibes clientes por WhatsApp y no siempre puedes contestar a tiempo.",
      "fit.yes.2": "Trabajas con citas o turnos y se te cruzan u olvidan.",
      "fit.yes.3": "Quieres que tus clientes vuelvan sin tener que escribirle uno por uno.",
      "fit.yes.4": "Tu equipo repite las mismas tareas a mano cada semana.",
      "fit.no.t": "Todavía no es para ti si…",
      "fit.no.1": "Recibes pocos mensajes al día y los contestas todos sin problema.",
      "fit.no.2": "Buscas un bot que venda solo sin que tú definas precios, horarios ni reglas.",

      "demo.eyebrow": "Demo en vivo",
      "demo.title": "Pruébalo tú mismo, ahora.",
      "demo.lead": "Escanea el código con la cámara de tu celular y habla con nuestro bot como si fueras un cliente. Pide una cita y mira cómo responde.",
      "demo.button": "Abrir el bot en WhatsApp",
      "demo.note": "¿Estás en el celular? Toca el botón: no puedes escanear tu propia pantalla.",
      "demo.caption": "Apunta la cámara aquí",
      "demo.qrAlt": "Código QR que abre el chat de WhatsApp con el bot demo de GG Pro Automations",

      "promise.title": "Claro desde el principio",
      "promise.1.t": "Tus clientes y tus datos son tuyos",
      "promise.1.d": "La lista de clientes, las citas y las conversaciones son de tu negocio. Si un día te vas, te las llevas.",
      "promise.2.t": "No inventa nada",
      "promise.2.d": "Precios, horarios y servicios salen de lo que tú nos das. Si no sabe algo, lo dice.",
      "promise.3.t": "Honesto con tus clientes",
      "promise.3.d": "Si le preguntan, el bot dice que es un asistente automático de tu negocio.",
      "promise.4.t": "Datos sensibles, al mínimo",
      "promise.4.d": "En consultorios y oficinas legales pide solo lo necesario para agendar. Nada de diagnósticos ni detalles del caso.",

      "faq.title": "Preguntas frecuentes",
      "faq.1.q": "¿Mis clientes tienen que descargar algo?",
      "faq.1.a": "No. Escanean el QR o tocan un enlace y se abre WhatsApp, que ya tienen en su celular.",
      "faq.2.q": "¿Quién configura el bot?",
      "faq.2.a": "Nosotros. Cargamos tus servicios, precios, horarios y mensajes; tú solo nos dices cómo trabajas.",
      "faq.3.q": "¿El bot puede inventar precios o horarios?",
      "faq.3.a": "No. Solo responde con la información que configuramos para tu negocio. Si no sabe algo, lo dice y ofrece comunicarte con el cliente.",
      "faq.4.q": "¿Y la información confidencial de mis pacientes o clientes?",
      "faq.4.a": "El bot pide solo lo necesario para agendar. No solicita diagnósticos ni detalles de casos.",
      "faq.5.q": "¿Cuánto cuesta?",
      "faq.5.a": "Las landings y los bots tienen precio fijo (míralos en Precios). Correos automáticos, bots internos y soluciones a medida se cotizan después de revisar tu caso, con precio cerrado antes de empezar.",
      "faq.6.q": "WhatsApp Business ya trae respuestas automáticas. ¿Para qué un bot?",
      "faq.6.a": "Las respuestas automáticas mandan el mismo mensaje a todos. Nuestro bot entiende lo que el cliente pide, revisa tu agenda real, reserva, reprograma, cancela y le da seguimiento después.",
      "faq.7.q": "¿Qué pasa si el bot no sabe contestar algo?",
      "faq.7.a": "Lo dice con honestidad y te pasa la conversación a ti o a tu equipo, para que nadie se quede sin respuesta.",
      "faq.8.q": "¿Solo hacen bots de WhatsApp?",
      "faq.8.a": "No. También hacemos páginas web, respuestas automáticas en Instagram, agendas en línea y automatizaciones a la medida de tu negocio.",

      "cta.title": "¿Cuántos clientes se te fueron este mes por no contestar a tiempo?",
      "cta.lead": "Escríbenos y en una conversación corta te decimos qué le conviene a tu negocio.",
      "cta.button": "Escríbenos por WhatsApp",

      "footer.location": "Santiago · La Vega · República Dominicana"
    },

    en: {
      "meta.title": "GG Pro Automations — Automation agency in the Dominican Republic",
      "meta.description": "Automation agency in the Dominican Republic: landing pages, WhatsApp and Instagram bots, automated emails and custom systems for your business.",
      "wa.demo": "Hi, I'd like to try the GG Pro Automations bot",
      "wa.contact": "Hi, I'm interested in automating my business",
      "wa.pain1": "Hi, I can't reply in time and I'm losing customers. I'm interested in a bot that answers and books.",
      "wa.pain2": "Hi, I want my customers to come back. I'm interested in automatic reminders and follow-up.",
      "wa.pain3": "Hi, I'm interested in a website for my business connected to WhatsApp.",
      "wa.pain4": "Hi, I have a process I do by hand and I'd like to automate it.",
      "wa.niche1": "Hi, I'd like a WhatsApp bot for my barbershop.",
      "wa.niche2": "Hi, I'd like a WhatsApp bot for my beauty salon.",
      "wa.niche3": "Hi, I'd like a WhatsApp bot for my medical practice.",
      "wa.niche4": "Hi, I'd like a WhatsApp bot for my law office.",
      "wa.planLanding": "Hi, I'm interested in the Landing page. Can you explain both options (one-time or with domain and hosting included)?",
      "wa.planBot": "Hi, I'm interested in the WhatsApp Bot (RD$3,900/month).",
      "wa.planIg": "Hi, I'm interested in the Instagram Bot (RD$2,900/month).",
      "wa.quote": "Hi, I'd like a quote for an automation for my business. Here's my case:",

      "skip": "Skip to content",
      "nav.demo": "Try the demo",
      "nav.pricing": "Pricing",

      "hero.eyebrow": "Automation agency · Dominican Republic",
      "hero.title": "Your business serves, books and sells. On its own.",
      "hero.lead": "Landing pages, WhatsApp and Instagram bots, automated emails and internal bots for your team. We review your case and build the solution you need.",
      "hero.cta": "See pricing",
      "hero.cta2": "Talk to us",
      "hero.trust.1": "Tailored solutions",
      "hero.trust.2": "We set it up for you",
      "hero.trust.3": "Fixed prices for landing pages and bots",

      "chat.name": "Barbershop (example)",
      "chat.status": "online · replies instantly",
      "chat.1": "Hey, any openings tomorrow for a haircut?",
      "chat.2": "Sure! Tomorrow I have 10:00 a.m., 2:30 p.m. or 5:00 p.m. with Luis. Which works best?",
      "chat.3": "5 o'clock",
      "chat.4": "Done ✅ Haircut tomorrow at 5:00 p.m. with Luis. I'll send you a reminder an hour before.",
      "chat.caption": "Example of a conversation with a GG Pro bot",

      "pain.title": "Where does it hurt?",
      "pain.lead": "Pick what's happening to you and we'll tell you how we fix it. Tap an option to message us on WhatsApp.",
      "pain.go": "I want this →",
      "pain.1.q": "“I can't reply in time and customers go elsewhere.”",
      "pain.1.f": "A bot that answers 24/7 on WhatsApp and Instagram and books on its own.",
      "pain.2.q": "“Customers come once and never come back.”",
      "pain.2.f": "Automatic reminders and follow-up for the next appointment or purchase.",
      "pain.3.q": "“I don't have a website, or mine doesn't bring customers.”",
      "pain.3.f": "A simple, fast website connected to your WhatsApp.",
      "pain.4.q": "“I do something by hand that eats hours every week.”",
      "pain.4.f": "Custom automation for that process: spreadsheets, emails, alerts, reports.",
      "services.title": "What we automate",
      "s.1.t": "Landing pages",
      "s.1.d": "A clear, fast page that explains what you sell and sends customers straight to your WhatsApp.",
      "s.2.t": "WhatsApp bots",
      "s.2.d": "They reply instantly, book with your real availability, send reminders and follow up.",
      "s.3.t": "Instagram bots",
      "s.3.d": "They answer DMs and comments and lead customers to buy or book.",
      "s.4.t": "Automated emails",
      "s.4.d": "Welcomes, confirmations, payment reminders and follow-ups sent at the right moment.",
      "s.5.t": "Internal bots",
      "s.5.d": "Assistants for one area of your company: sales, collections, inventory, HR or support.",
      "s.6.t": "Custom solutions",
      "s.6.d": "A process no tool covers? We review it and automate it for you.",

      "how.title": "How it works",
      "how.1.t": "Tell us your case",
      "how.1.d": "On WhatsApp or a short call: how you work, what eats your time and where you lose customers.",
      "how.2.t": "We propose the solution",
      "how.2.d": "What we'll automate, what it costs and when it's ready. No surprises.",
      "how.3.t": "We get it running",
      "how.3.d": "We build it, test it with your real cases and keep fine-tuning it with you.",

      "features.title": "What a GG Pro WhatsApp bot does",
      "f.1.t": "Books with real availability",
      "f.1.d": "Checks each professional's schedule, days off and existing appointments. No double bookings.",
      "f.2.t": "Confirmations and reminders",
      "f.2.d": "Fewer no-shows: customers get a confirmation and a reminder before their appointment.",
      "f.3.t": "Reschedule and cancel",
      "f.3.d": "All from the same chat, no phone calls or back-and-forth.",
      "f.4.t": "Follow-up that brings them back",
      "f.4.d": "Timely messages for the next haircut, check-up, service or maintenance.",
      "f.5.t": "In person, phone or video call",
      "f.5.d": "Each professional decides how they work. One QR per business or per person.",
      "f.6.t": "Hands off to a person when needed",
      "f.6.d": "If the customer asks for you or it's urgent, the bot passes the conversation to you.",
      "pricing.title": "Clear pricing",
      "pricing.lead": "Landing pages and bots have fixed prices. Everything else is quoted after we review your case, with a set price before we start.",
      "price.once": "one-time",
      "price.month": "/month",
      "plan.badge": "Most popular",
      "plan.cta": "I want it",
      "plan.landing.t": "Landing page",
      "plan.landing.for": "To get online and receive customers on WhatsApp.",
      "plan.landing.1": "One-section page, mobile-friendly",
      "plan.landing.2": "Button and QR code to your WhatsApp",
      "plan.landing.3": "In Spanish and English if you need it",
      "plan.landing.setup": "We build it and publish it on your domain and hosting.",
      "plan.landing.hosted.t": "Or all-inclusive",
      "plan.landing.hosted.d": ".com domain, hosting, security certificate (https) and 1 change per month. We handle everything.",
      "plan.bot.t": "WhatsApp bot",
      "plan.bot.for": "To serve and book customers without being glued to your phone.",
      "plan.bot.setup": "+ RD$14,900 setup (one-time)",
      "plan.bot.1": "Replies 24/7 with your business information",
      "plan.bot.2": "Books, reschedules and cancels with your real availability",
      "plan.bot.3": "Appointment confirmations and reminders",
      "plan.bot.4": "Hands the conversation to you when needed",
      "plan.bot.5": "Monthly adjustments and support included",
      "plan.cap": "Up to 1,000 conversations per month",
      "plan.more": "See details",
      "s.more": "Learn more →",
      "plan.ig.t": "Instagram bot",
      "plan.ig.for": "So no DM goes unanswered.",
      "plan.ig.setup": "+ RD$9,900 setup (one-time)",
      "plan.ig.1": "Answers DMs 24/7",
      "plan.ig.2": "Answers questions about prices, hours and location",
      "plan.ig.3": "Sends customers to your WhatsApp or to book",
      "plan.ig.4": "Monthly adjustments and support included",
      "quote.t": "Automated emails, internal bots and custom solutions",
      "quote.d": "Every company works differently. Tell us your case, we review it and give you a set price before we start.",
      "quote.cta": "Request a quote",
      "pricing.note": "Prices in Dominican pesos. A conversation is a chat with one customer during one day; if you go over 1,000 a month, we'll let you know and adjust the plan. WhatsApp template messages (reminders outside the 24-hour window) are billed separately at Meta's rates.",

      "niches.title": "Built for service businesses",
      "niches.lead": "Tap your type of business and we'll show you how yours would work.",
      "niches.1": "Barbershops",
      "niches.2": "Beauty salons",
      "niches.3": "Medical practices",
      "niches.4": "Law offices",
      "niches.more": "Not listed? Message us",

      "fit.title": "Is it for you?",
      "fit.yes.t": "It's for you if…",
      "fit.yes.1": "Customers reach you on WhatsApp and you can't always reply in time.",
      "fit.yes.2": "You work with appointments and they overlap or get forgotten.",
      "fit.yes.3": "You want customers to come back without messaging each one yourself.",
      "fit.yes.4": "Your team repeats the same manual tasks every week.",
      "fit.no.t": "Not for you yet if…",
      "fit.no.1": "You get few messages a day and answer them all with no trouble.",
      "fit.no.2": "You want a bot that sells on its own without you setting prices, hours or rules.",

      "demo.eyebrow": "Live demo",
      "demo.title": "Try it yourself, right now.",
      "demo.lead": "Scan the code with your phone camera and chat with our bot as if you were a customer. Ask for an appointment and see how it replies.",
      "demo.button": "Open the bot in WhatsApp",
      "demo.note": "On your phone? Tap the button — you can't scan your own screen.",
      "demo.caption": "Point your camera here",
      "demo.qrAlt": "QR code that opens a WhatsApp chat with the GG Pro Automations demo bot",

      "promise.title": "Clear from day one",
      "promise.1.t": "Your customers and data are yours",
      "promise.1.d": "Your customer list, appointments and conversations belong to your business. If you ever leave, you take them with you.",
      "promise.2.t": "It doesn't make things up",
      "promise.2.d": "Prices, hours and services come from what you give us. If it doesn't know something, it says so.",
      "promise.3.t": "Honest with your customers",
      "promise.3.d": "If asked, the bot says it's your business's automated assistant.",
      "promise.4.t": "Sensitive data kept to a minimum",
      "promise.4.d": "For medical and law offices it only asks what's needed to book. No diagnoses or case details.",

      "faq.title": "Frequently asked questions",
      "faq.1.q": "Do my customers need to download anything?",
      "faq.1.a": "No. They scan the QR or tap a link and WhatsApp opens — they already have it on their phone.",
      "faq.2.q": "Who sets up the bot?",
      "faq.2.a": "We do. We load your services, prices, hours and messages; you just tell us how you work.",
      "faq.3.q": "Can the bot make up prices or hours?",
      "faq.3.a": "No. It only answers with the information we set up for your business. If it doesn't know something, it says so and offers to connect the customer with you.",
      "faq.4.q": "What about my patients' or clients' confidential information?",
      "faq.4.a": "The bot only asks for what's needed to book. It never requests diagnoses or case details.",
      "faq.5.q": "How much does it cost?",
      "faq.5.a": "Landing pages and bots have fixed prices (see Pricing). Automated emails, internal bots and custom solutions are quoted after we review your case, with a set price before we start.",
      "faq.6.q": "WhatsApp Business already has auto-replies. Why a bot?",
      "faq.6.a": "Auto-replies send the same message to everyone. Our bot understands what the customer asks, checks your real schedule, books, reschedules, cancels and follows up afterwards.",
      "faq.7.q": "What if the bot doesn't know the answer?",
      "faq.7.a": "It says so honestly and passes the conversation to you or your team, so no one is left without a reply.",
      "faq.8.q": "Do you only build WhatsApp bots?",
      "faq.8.a": "No. We also build websites, Instagram auto-replies, online booking and automations tailored to your business.",

      "cta.title": "How many customers did you lose this month by not replying in time?",
      "cta.lead": "Message us and in a short conversation we'll tell you what fits your business.",
      "cta.button": "Message us on WhatsApp",

      "footer.location": "Santiago · La Vega · Dominican Republic"
    }
  };

  // Páginas de servicio: agregan o reemplazan textos con window.GG_I18N_EXTRA.
  var extra = window.GG_I18N_EXTRA;
  if (extra) {
    Object.keys(translations).forEach(function (lang) {
      if (!extra[lang]) return;
      Object.keys(extra[lang]).forEach(function (k) { translations[lang][k] = extra[lang][k]; });
    });
  }

  var STORAGE_KEY = "ggpro-lang";

  function waLink(kind, lang) {
    var text = translations[lang]["wa." + kind] || translations[lang]["wa.contact"];
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && translations[fromUrl]) return fromUrl;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) return saved;
    } catch (e) { /* localStorage no disponible */ }
    var nav = (navigator.language || "es").toLowerCase();
    return nav.indexOf("en") === 0 ? "en" : "es";
  }

  function applyLang(lang) {
    var dict = translations[lang];
    document.documentElement.lang = lang;
    document.title = dict["meta.title"];
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict["meta.description"]);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-alt")];
      if (value !== undefined) el.setAttribute("alt", value);
    });
    document.querySelectorAll(".js-wa").forEach(function (el) {
      el.setAttribute("href", waLink(el.getAttribute("data-wa") || "contact", lang));
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      applyLang(lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignorar */ }
    });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(detectLang());
})();
