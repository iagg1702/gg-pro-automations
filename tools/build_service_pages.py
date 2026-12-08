"""Genera las páginas de servicio de la landing (landing/servicios/*.html).

Uso (desde la raíz del repo):
    python tools/build_service_pages.py

El contenido (ES/EN) vive en SERVICES. Cada página usa los estilos y el main.js
de la landing; los textos propios de la página van en window.GG_I18N_EXTRA.
"""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "landing" / "servicios"
WA_NUMBER = "15556318238"

COMMON = {
    "es": {
        "svc.nav.services": "Servicios",
        "svc.eyebrow": "Servicio",
        "svc.cta.price": "Ver precio",
        "svc.cta.wa": "Escríbenos por WhatsApp",
        "svc.benefits.title": "Ventajas para tu negocio",
        "svc.examples.title": "Ejemplos",
        "svc.examples.note": "Así lo usaría un negocio como el tuyo.",
        "svc.example.own": "Hecho por nosotros",
        "svc.price.title": "Precio",
        "svc.quote.price": "Se cotiza",
        "svc.quote.d": "Depende de qué hay que automatizar, de dónde salen los datos y qué herramientas usas. Nos cuentas tu caso y te damos un precio cerrado antes de empezar.",
        "svc.quote.cta": "Pedir cotización",
        "svc.faq.title": "Preguntas frecuentes",
        "svc.more.title": "Otros servicios",
        "svc.cta.lead": "Cuéntanos de tu negocio y te decimos cómo quedaría.",
        "svc.home": "Inicio",
    },
    "en": {
        "svc.nav.services": "Services",
        "svc.eyebrow": "Service",
        "svc.cta.price": "See pricing",
        "svc.cta.wa": "Message us on WhatsApp",
        "svc.benefits.title": "How it helps your business",
        "svc.examples.title": "Examples",
        "svc.examples.note": "How a business like yours would use it.",
        "svc.example.own": "Built by us",
        "svc.price.title": "Pricing",
        "svc.quote.price": "Quoted",
        "svc.quote.d": "It depends on what needs automating, where the data comes from and which tools you use. Tell us your case and we'll give you a set price before we start.",
        "svc.quote.cta": "Request a quote",
        "svc.faq.title": "Frequently asked questions",
        "svc.more.title": "Other services",
        "svc.cta.lead": "Tell us about your business and we'll show you how it would work.",
        "svc.home": "Home",
    },
}

# price: ("landing",) | ("monthly", monthly, setup) | ("quote",)
SERVICES = [
    {
        "slug": "landing",
        "price": ("landing",),
        "chat": False,
        "es": {
            "name": "Landings",
            "meta.title": "Landings para negocios en RD — GG Pro Automations",
            "meta.description": "Landings rápidas y pensadas para el celular que llevan a tus clientes directo a tu WhatsApp. Desde RD$14,900.",
            "wa": "Hola, me interesa una landing para mi negocio.",
            "title": "Una landing que convierte visitas en mensajes de WhatsApp",
            "lead": "Una página clara, rápida y pensada para el celular que explica lo que vendes y lleva al cliente directo a escribirte.",
            "benefits": [
                ("Te ves más serio", "Un enlace propio para Instagram, Google y tus tarjetas inspira más confianza que un número suelto."),
                ("Directo a WhatsApp", "Cada botón abre un chat con un mensaje ya escrito, así sabes qué busca el cliente antes de contestar."),
                ("Rápida en el celular", "Sin plantillas pesadas: carga rápido aunque el cliente tenga mala señal."),
                ("Lista para crecer", "Cuando quieras, le conectamos un bot, un formulario o una agenda."),
            ],
            "examples": [
                ("Barbería", "Servicios con precios, fotos del local, ubicación en el mapa y un botón para pedir turno por WhatsApp."),
                ("Consultorio", "Especialidades, horarios, cómo llegar y un botón para pedir una cita."),
                ("Esta misma página", "La página que estás viendo la hicimos nosotros: bilingüe, con QR de demo y botones que abren WhatsApp con el mensaje listo."),
            ],
            "includes.title": "Qué incluye",
            "includes": [
                "Diseño de una sección adaptado al celular",
                "Textos ordenados a partir de lo que nos cuentas",
                "Botones y código QR a tu WhatsApp",
                "Ubicación, horarios y redes sociales",
                "Versión en español e inglés si la necesitas",
            ],
            "faq": [
                ("¿Qué diferencia hay entre las dos opciones?", "Con el pago único te entregamos la página publicada en tu dominio y tu hosting, y tú los pagas aparte. Con todo incluido nosotros ponemos el dominio y el hosting, la mantenemos y te hacemos un cambio al mes."),
                ("¿Qué necesito darles?", "Tu logo, fotos de tu negocio, tus servicios (con precios si quieres mostrarlos), horarios, ubicación y tu número de WhatsApp."),
                ("¿Cuánto tarda?", "Depende de qué tan rápido nos envíes textos, fotos y logo. Con eso listo, son pocos días."),
            ],
            "cta.title": "¿Quieres tu landing?",
        },
        "en": {
            "name": "Landing pages",
            "meta.title": "Landing pages for businesses in the DR — GG Pro Automations",
            "meta.description": "Fast, mobile-first landing pages that send your customers straight to your WhatsApp. From RD$14,900.",
            "wa": "Hi, I'm interested in a landing page for my business.",
            "title": "A landing page that turns visits into WhatsApp messages",
            "lead": "A clear, fast, mobile-first page that explains what you sell and sends customers straight to message you.",
            "benefits": [
                ("Look more professional", "Your own link for Instagram, Google and your business cards builds more trust than a bare phone number."),
                ("Straight to WhatsApp", "Every button opens a chat with a ready-made message, so you know what the customer wants before replying."),
                ("Fast on mobile", "No heavy templates: it loads fast even on a weak signal."),
                ("Ready to grow", "Whenever you want, we connect a bot, a form or online booking."),
            ],
            "examples": [
                ("Barbershop", "Services with prices, photos of the shop, a map and a button to book on WhatsApp."),
                ("Medical practice", "Specialties, hours, directions and a button to request an appointment."),
                ("This very page", "The page you're looking at was built by us: bilingual, with a demo QR and buttons that open WhatsApp with the message ready."),
            ],
            "includes.title": "What's included",
            "includes": [
                "One-section, mobile-friendly design",
                "Copy organized from what you tell us",
                "Buttons and QR code to your WhatsApp",
                "Location, hours and social media",
                "Spanish and English versions if you need them",
            ],
            "faq": [
                ("What's the difference between the two options?", "With the one-time payment we deliver the page published on your domain and hosting, which you pay for separately. With all-inclusive we provide the domain and hosting, maintain the page and make one change per month."),
                ("What do I need to send you?", "Your logo, photos of your business, your services (with prices if you want to show them), hours, location and WhatsApp number."),
                ("How long does it take?", "It depends on how quickly you send us text, photos and logo. Once we have them, just a few days."),
            ],
            "cta.title": "Want your landing page?",
        },
    },
    {
        "slug": "whatsapp",
        "price": ("monthly", "RD$3,900", "RD$14,900"),
        "chat": True,
        "es": {
            "name": "Bots de WhatsApp",
            "meta.title": "Bot de WhatsApp que agenda citas — GG Pro Automations",
            "meta.description": "Bot de WhatsApp que responde 24/7, agenda con tu disponibilidad real y envía recordatorios. RD$3,900/mes.",
            "wa": "Hola, me interesa el bot de WhatsApp para mi negocio.",
            "title": "Un bot de WhatsApp que atiende y agenda por ti",
            "lead": "Responde al instante con la información de tu negocio, agenda con tu disponibilidad real y les recuerda la cita a tus clientes. Tú solo atiendes.",
            "benefits": [
                ("Ningún mensaje sin respuesta", "Contesta de día, de noche y en fin de semana, aunque estés atendiendo a otro cliente."),
                ("Menos citas olvidadas", "Confirma al agendar y envía un recordatorio antes de la cita."),
                ("Cero dobles reservas", "Revisa el horario de cada profesional, sus días libres y las citas que ya hay."),
                ("Tú decides cuándo intervenir", "Si el cliente pide hablar contigo o es algo urgente, el bot te pasa la conversación."),
            ],
            "examples": [
                ("Barbería", "El cliente pide turno para mañana; el bot ofrece las horas libres de cada barbero y lo agenda con el que elija."),
                ("Consultorio", "El paciente pide cita; el bot pregunta solo lo necesario para agendar y le recuerda la consulta. Nunca pide diagnósticos."),
                ("Oficina de abogados", "Un cliente quiere una consulta; el bot ofrece presencial, llamada o videollamada según cómo atienda cada abogado."),
            ],
            "includes.title": "Qué incluye",
            "includes": [
                "Configuración de tus servicios, precios, horarios y mensajes",
                "Respuestas 24/7 con la información de tu negocio",
                "Agendar, reprogramar y cancelar con tu disponibilidad real",
                "Confirmaciones y recordatorios de citas",
                "Aviso a ti cuando hace falta una persona",
                "Hasta 1,000 conversaciones al mes",
                "Ajustes y soporte cada mes",
            ],
            "faq": [
                ("¿Qué cuenta como una conversación?", "El chat con un cliente durante un día. Si te escribe 10 veces el mismo día, cuenta como una."),
                ("¿Qué pasa si paso de 1,000 conversaciones?", "Te avisamos y vemos juntos cómo ajustar el plan."),
                ("¿Se cobran aparte los recordatorios?", "Contestarle a un cliente que te escribe no tiene costo de Meta. Los recordatorios con plantilla fuera de la ventana de 24 horas tienen una tarifa de Meta que se cobra aparte."),
                ("¿Puedo probarlo antes?", "Sí. Escanea el QR de la demo en nuestra página principal y habla con el bot como si fueras un cliente."),
            ],
            "cta.title": "¿Listo para que tu WhatsApp agende solo?",
        },
        "en": {
            "name": "WhatsApp bots",
            "meta.title": "WhatsApp bot that books appointments — GG Pro Automations",
            "meta.description": "A WhatsApp bot that replies 24/7, books with your real availability and sends reminders. RD$3,900/month.",
            "wa": "Hi, I'm interested in the WhatsApp bot for my business.",
            "title": "A WhatsApp bot that serves and books for you",
            "lead": "It replies instantly with your business information, books with your real availability and reminds customers of their appointment. You just do the work.",
            "benefits": [
                ("No message left unanswered", "It replies day, night and weekends, even while you're with another customer."),
                ("Fewer no-shows", "It confirms when booking and sends a reminder before the appointment."),
                ("Zero double bookings", "It checks each professional's schedule, days off and existing appointments."),
                ("You decide when to step in", "If the customer asks for you or it's urgent, the bot hands you the conversation."),
            ],
            "examples": [
                ("Barbershop", "A customer asks for a slot tomorrow; the bot offers each barber's free times and books the one they pick."),
                ("Medical practice", "A patient asks for an appointment; the bot asks only what's needed to book and sends a reminder. It never asks for diagnoses."),
                ("Law office", "A client wants a consultation; the bot offers in person, phone or video, depending on how each lawyer works."),
            ],
            "includes.title": "What's included",
            "includes": [
                "Setup of your services, prices, hours and messages",
                "24/7 replies with your business information",
                "Booking, rescheduling and cancelling with your real availability",
                "Appointment confirmations and reminders",
                "Alerts you when a person is needed",
                "Up to 1,000 conversations per month",
                "Monthly adjustments and support",
            ],
            "faq": [
                ("What counts as a conversation?", "A chat with one customer during one day. If they message you 10 times the same day, it counts as one."),
                ("What if I go over 1,000 conversations?", "We'll let you know and work out together how to adjust the plan."),
                ("Are reminders billed separately?", "Replying to a customer who writes to you has no Meta fee. Template reminders outside the 24-hour window have a Meta fee that's billed separately."),
                ("Can I try it first?", "Yes. Scan the demo QR on our home page and chat with the bot as if you were a customer."),
            ],
            "cta.title": "Ready for your WhatsApp to book on its own?",
        },
    },
    {
        "slug": "instagram",
        "price": ("monthly", "RD$2,900", "RD$9,900"),
        "chat": False,
        "es": {
            "name": "Bots de Instagram",
            "meta.title": "Bot de Instagram que responde DMs — GG Pro Automations",
            "meta.description": "Bot de Instagram que contesta tus mensajes directos 24/7 y lleva al cliente a WhatsApp o a agendar. RD$2,900/mes.",
            "wa": "Hola, me interesa el bot de Instagram para mi negocio.",
            "title": "Un bot de Instagram que contesta tus mensajes directos",
            "lead": "Responde los DMs al instante, contesta las preguntas de siempre y lleva al cliente a tu WhatsApp o a agendar.",
            "benefits": [
                ("Responde cuando el post se mueve", "Las preguntas llegan cuando una publicación se comparte. El bot contesta al momento, no al día siguiente."),
                ("Adiós al “¿precio?”", "Contesta precios, horarios y ubicación con tu información, sin que escribas lo mismo una y otra vez."),
                ("Del DM a la venta", "Lleva al cliente interesado a tu WhatsApp, a tu landing o a agendar."),
                ("Tu tono, tu marca", "Habla como tu negocio: cercano para un salón, más formal para una oficina."),
            ],
            "examples": [
                ("Salón de belleza", "Una clienta pregunta por un tratamiento que vio en un reel; el bot le da precio y duración y le ofrece agendar."),
                ("Tienda", "Preguntan por un producto; el bot responde con la información que tienes cargada y pasa la conversación a WhatsApp para cerrar la venta."),
                ("Restaurante", "Preguntan el horario y si aceptan reservas; el bot responde y envía el enlace para reservar."),
            ],
            "includes.title": "Qué incluye",
            "includes": [
                "Configuración con tus preguntas frecuentes, precios y horarios",
                "Respuestas a mensajes directos 24/7",
                "Paso del cliente a tu WhatsApp o a agendar",
                "Hasta 1,000 conversaciones al mes",
                "Ajustes y soporte cada mes",
            ],
            "faq": [
                ("¿Necesito una cuenta especial?", "Una cuenta profesional de Instagram (de empresa o de creador). Si todavía es personal, te ayudamos a cambiarla; es gratis."),
                ("¿También responde comentarios?", "El plan incluye los mensajes directos. Si también quieres responder comentarios de tus publicaciones, pregúntanos y lo agregamos."),
                ("¿Lo puedo combinar con el bot de WhatsApp?", "Sí. Instagram sirve para que te descubran y WhatsApp para agendar: el bot de Instagram puede pasar al cliente a tu WhatsApp."),
            ],
            "cta.title": "¿Quieres dejar de contestar DMs a mano?",
        },
        "en": {
            "name": "Instagram bots",
            "meta.title": "Instagram bot that answers DMs — GG Pro Automations",
            "meta.description": "An Instagram bot that answers your DMs 24/7 and sends customers to WhatsApp or to book. RD$2,900/month.",
            "wa": "Hi, I'm interested in the Instagram bot for my business.",
            "title": "An Instagram bot that answers your DMs",
            "lead": "It replies to DMs instantly, answers the usual questions and sends customers to your WhatsApp or to book.",
            "benefits": [
                ("Replies while the post is hot", "Questions arrive when a post gets shared. The bot answers right away, not the next day."),
                ("Goodbye to “price?”", "It answers prices, hours and location with your information, so you don't type the same thing over and over."),
                ("From DM to sale", "It sends interested customers to your WhatsApp, your landing page or to book."),
                ("Your tone, your brand", "It speaks like your business: friendly for a salon, more formal for an office."),
            ],
            "examples": [
                ("Beauty salon", "A customer asks about a treatment she saw in a reel; the bot gives price and duration and offers to book."),
                ("Shop", "Someone asks about a product; the bot answers with the information you've loaded and moves the chat to WhatsApp to close the sale."),
                ("Restaurant", "Someone asks about hours and reservations; the bot answers and sends the booking link."),
            ],
            "includes.title": "What's included",
            "includes": [
                "Setup with your FAQs, prices and hours",
                "24/7 replies to direct messages",
                "Hands customers to your WhatsApp or to booking",
                "Up to 1,000 conversations per month",
                "Monthly adjustments and support",
            ],
            "faq": [
                ("Do I need a special account?", "A professional Instagram account (business or creator). If yours is still personal, we'll help you switch; it's free."),
                ("Does it reply to comments too?", "The plan covers direct messages. If you also want replies to post comments, ask us and we'll add it."),
                ("Can I combine it with the WhatsApp bot?", "Yes. Instagram helps people discover you and WhatsApp is for booking: the Instagram bot can hand customers to your WhatsApp."),
            ],
            "cta.title": "Ready to stop answering DMs by hand?",
        },
    },
    {
        "slug": "correos",
        "price": ("quote",),
        "chat": False,
        "es": {
            "name": "Correos automáticos",
            "meta.title": "Correos automáticos para tu negocio — GG Pro Automations",
            "meta.description": "Bienvenidas, confirmaciones, cobros y seguimientos que se envían solos, conectados a tus formularios, agenda u hojas de cálculo.",
            "wa": "Hola, quiero cotizar correos automáticos para mi negocio.",
            "title": "Correos que salen solos en el momento justo",
            "lead": "Bienvenidas, confirmaciones, cobros, recordatorios y seguimientos automáticos, conectados a tus formularios, tu agenda o tus hojas de cálculo.",
            "benefits": [
                ("Nadie se queda esperando", "Quien llena un formulario recibe al instante un correo con lo que pidió."),
                ("Cobras a tiempo", "Recordatorios de pago antes y después del vencimiento, sin perseguir a nadie."),
                ("Tu marca en cada correo", "Plantillas con tu logo, tus colores y tu tono."),
                ("Horas de vuelta", "Lo que hoy copias y pegas a mano se envía solo."),
            ],
            "examples": [
                ("Consultorio", "Después de agendar, el paciente recibe un correo con la dirección, qué llevar y cómo prepararse."),
                ("Oficina de abogados", "Al entrar un cliente nuevo, se envía la bienvenida con la lista de documentos que necesitas."),
                ("Empresa de servicios", "Cada fin de mes salen los recordatorios de pago a los clientes con facturas pendientes."),
            ],
            "includes.title": "Qué podemos automatizar",
            "includes": [
                "Bienvenida a nuevos clientes",
                "Confirmaciones de citas, pedidos o formularios",
                "Recordatorios de pago y cobros",
                "Seguimiento después del servicio",
                "Reportes internos para tu equipo",
                "Conexión con tus formularios, agenda u hojas de cálculo",
            ],
            "faq": [
                ("¿Desde qué correo se envían?", "Desde el correo de tu negocio, para que el cliente reconozca quién le escribe."),
                ("¿Los correos caen en spam?", "Configuramos tu dominio para que los correos tengan muchas más probabilidades de llegar a la bandeja de entrada."),
                ("¿Puedo cambiar los textos después?", "Sí. Te los ajustamos cuando lo necesites."),
            ],
            "cta.title": "¿Qué correo envías a mano todas las semanas?",
        },
        "en": {
            "name": "Automated emails",
            "meta.title": "Automated emails for your business — GG Pro Automations",
            "meta.description": "Welcomes, confirmations, payment reminders and follow-ups sent automatically, connected to your forms, calendar or spreadsheets.",
            "wa": "Hi, I'd like a quote for automated emails for my business.",
            "title": "Emails that go out on their own, right on time",
            "lead": "Automatic welcomes, confirmations, payment reminders and follow-ups, connected to your forms, calendar or spreadsheets.",
            "benefits": [
                ("No one is left waiting", "Whoever fills in a form instantly gets an email with what they asked for."),
                ("Get paid on time", "Payment reminders before and after the due date, without chasing anyone."),
                ("Your brand in every email", "Templates with your logo, colors and tone."),
                ("Hours back", "What you copy and paste by hand today goes out on its own."),
            ],
            "examples": [
                ("Medical practice", "After booking, the patient gets an email with the address, what to bring and how to prepare."),
                ("Law office", "When a new client signs on, a welcome email goes out with the list of documents you need."),
                ("Service company", "At the end of each month, payment reminders go out to customers with pending invoices."),
            ],
            "includes.title": "What we can automate",
            "includes": [
                "Welcome emails for new customers",
                "Confirmations for appointments, orders or forms",
                "Payment reminders and collections",
                "Follow-up after the service",
                "Internal reports for your team",
                "Connection to your forms, calendar or spreadsheets",
            ],
            "faq": [
                ("Which address are they sent from?", "From your business email, so customers recognize who is writing."),
                ("Will they land in spam?", "We set up your domain so your emails are far more likely to reach the inbox."),
                ("Can I change the text later?", "Yes. We'll adjust it whenever you need."),
            ],
            "cta.title": "Which email do you send by hand every week?",
        },
    },
    {
        "slug": "bots-internos",
        "price": ("quote",),
        "chat": False,
        "es": {
            "name": "Bots internos",
            "meta.title": "Bots internos para tu empresa — GG Pro Automations",
            "meta.description": "Asistentes para ventas, cobros, inventario o recursos humanos que responden a tu equipo y hacen las tareas repetitivas.",
            "wa": "Hola, quiero cotizar un bot interno para mi empresa.",
            "title": "Bots internos que le quitan trabajo repetitivo a tu equipo",
            "lead": "Asistentes para un área específica de tu empresa: responden a tu equipo, consultan tus datos y hacen las tareas de siempre.",
            "benefits": [
                ("Respuestas al instante", "Políticas, precios, procesos o inventario: tu equipo pregunta y el bot responde con tu información."),
                ("Menos tareas repetitivas", "Registrar, actualizar, avisar y reportar se hace solo."),
                ("Menos errores", "Los datos se registran una vez, siempre igual, sin olvidos."),
                ("Con lo que ya usas", "Se conecta a WhatsApp, correo, hojas de cálculo o tu sistema."),
            ],
            "examples": [
                ("Ventas", "Tu vendedor pregunta por WhatsApp el precio y la disponibilidad de un producto y el bot le responde al momento."),
                ("Cobros", "Cada mañana el bot le envía al encargado la lista de facturas vencidas del día."),
                ("Recursos humanos", "Los empleados consultan sus días de vacaciones, políticas o formularios sin interrumpir a nadie."),
            ],
            "includes.title": "Qué podemos automatizar",
            "includes": [
                "Consultas de inventario y precios",
                "Seguimiento de cobros",
                "Preguntas frecuentes de empleados",
                "Registro de pedidos o reportes de campo",
                "Avisos y reportes diarios",
                "Conexión con tus hojas de cálculo, correo o sistema",
            ],
            "faq": [
                ("¿Mis datos quedan seguros?", "Definimos contigo qué información puede ver el bot y quién puede usarlo. Tus datos siguen siendo tuyos."),
                ("¿Tengo que cambiar mis sistemas?", "No. Lo conectamos a lo que ya usas; si algo no se puede conectar, te lo decimos antes de empezar."),
                ("¿Cómo empezamos?", "Nos cuentas qué tarea le quita más tiempo a tu equipo, la revisamos y te proponemos la solución con precio cerrado."),
            ],
            "cta.title": "¿Qué tarea le quita más tiempo a tu equipo?",
        },
        "en": {
            "name": "Internal bots",
            "meta.title": "Internal bots for your company — GG Pro Automations",
            "meta.description": "Assistants for sales, collections, inventory or HR that answer your team and handle repetitive tasks.",
            "wa": "Hi, I'd like a quote for an internal bot for my company.",
            "title": "Internal bots that take repetitive work off your team",
            "lead": "Assistants for one area of your company: they answer your team, look up your data and handle the usual tasks.",
            "benefits": [
                ("Instant answers", "Policies, prices, processes or inventory: your team asks and the bot answers with your information."),
                ("Fewer repetitive tasks", "Logging, updating, alerting and reporting happen on their own."),
                ("Fewer mistakes", "Data is entered once, the same way every time, nothing forgotten."),
                ("With what you already use", "It connects to WhatsApp, email, spreadsheets or your system."),
            ],
            "examples": [
                ("Sales", "Your salesperson asks on WhatsApp for a product's price and availability and the bot answers right away."),
                ("Collections", "Every morning the bot sends the person in charge the list of invoices due that day."),
                ("Human resources", "Employees check their vacation days, policies or forms without interrupting anyone."),
            ],
            "includes.title": "What we can automate",
            "includes": [
                "Inventory and price lookups",
                "Collections follow-up",
                "Employee FAQs",
                "Order logging or field reports",
                "Daily alerts and reports",
                "Connection to your spreadsheets, email or system",
            ],
            "faq": [
                ("Is my data safe?", "We define with you what information the bot can see and who can use it. Your data stays yours."),
                ("Do I have to change my systems?", "No. We connect it to what you already use; if something can't be connected, we tell you before we start."),
                ("How do we start?", "Tell us which task takes up most of your team's time, we review it and propose a solution with a set price."),
            ],
            "cta.title": "Which task takes up most of your team's time?",
        },
    },
]

WA_ICON = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>'


def esc(s):
    return html.escape(s, quote=True)


def flatten(svc, lang):
    """Claves i18n de la página para un idioma."""
    d = svc[lang]
    p = "svc." + svc["slug"]
    out = {
        "meta.title": d["meta.title"],
        "meta.description": d["meta.description"],
        "wa.svc": d["wa"],
        p + ".name": d["name"],
        p + ".title": d["title"],
        p + ".lead": d["lead"],
        p + ".includes.title": d["includes.title"],
        p + ".cta.title": d["cta.title"],
    }
    for i, (t, txt) in enumerate(d["benefits"], 1):
        out[f"{p}.b.{i}.t"] = t
        out[f"{p}.b.{i}.d"] = txt
    for i, (t, txt) in enumerate(d["examples"], 1):
        out[f"{p}.e.{i}.t"] = t
        out[f"{p}.e.{i}.d"] = txt
    for i, txt in enumerate(d["includes"], 1):
        out[f"{p}.i.{i}"] = txt
    for i, (q, a) in enumerate(d["faq"], 1):
        out[f"{p}.f.{i}.q"] = q
        out[f"{p}.f.{i}.a"] = a
    # nombres de los otros servicios, para la sección "Otros servicios"
    for other in SERVICES:
        out[f"svc.{other['slug']}.name"] = other[lang]["name"]
    out.update(COMMON[lang])
    return out


def t(key, es_dict, tag="span", cls=None):
    c = f' class="{cls}"' if cls else ""
    return f'<{tag}{c} data-i18n="{key}">{esc(es_dict[key])}</{tag}>'


def wa_link(cls, kind, inner):
    return (f'<a class="{cls} js-wa" href="https://wa.me/{WA_NUMBER}" target="_blank" '
            f'rel="noopener" data-wa="{kind}">{inner}</a>')


def price_block(svc, es):
    kind = svc["price"][0]
    if kind == "landing":
        return f'''
        <div class="price-options">
          <div class="price-opt">
            <strong data-i18n="svc.landing.opt1">Solo la landing</strong>
            <p class="price"><span class="price-num">RD$14,900</span> <span class="price-unit" data-i18n="price.once">pago único</span></p>
            <p data-i18n="plan.landing.setup">La preparamos y la publicamos en tu dominio y tu hosting.</p>
          </div>
          <div class="price-opt price-opt-featured">
            <strong data-i18n="plan.landing.hosted.t">O con todo incluido</strong>
            <p class="price"><span class="price-num">RD$9,900</span> <span class="price-unit">+ RD$1,490<span data-i18n="price.month">/mes</span></span></p>
            <p data-i18n="plan.landing.hosted.d">Dominio .com, hosting, certificado de seguridad (https) y 1 cambio al mes. Tú no te ocupas de nada.</p>
          </div>
        </div>
        <div class="price-cta">{wa_link("btn", "svc", t("plan.cta", {"plan.cta": "Lo quiero"}))}</div>'''
    if kind == "monthly":
        _, monthly, setup = svc["price"]
        return f'''
        <div class="price-box">
          <div>
            <p class="price"><span class="price-num">{monthly}</span> <span class="price-unit" data-i18n="price.month">/mes</span></p>
            <p class="price-setup">+ {setup} <span data-i18n="svc.setup">de instalación (pago único)</span></p>
          </div>
          {wa_link("btn", "svc", t("plan.cta", {"plan.cta": "Lo quiero"}))}
        </div>'''
    return f'''
        <div class="price-box">
          <div>
            <p class="price"><span class="price-num" data-i18n="svc.quote.price">Se cotiza</span></p>
            <p class="price-setup" data-i18n="svc.quote.d">{esc(COMMON["es"]["svc.quote.d"])}</p>
          </div>
          {wa_link("btn", "svc", t("svc.quote.cta", COMMON["es"]))}
        </div>'''


CHAT = '''
        <figure class="chat" aria-labelledby="chat-caption">
          <div class="chat-head">
            <span class="chat-avatar" aria-hidden="true">B</span>
            <span>
              <strong data-i18n="chat.name">Barbería (ejemplo)</strong>
              <small data-i18n="chat.status">en línea · responde al instante</small>
            </span>
          </div>
          <div class="chat-body">
            <p class="msg msg-in" data-i18n="chat.1">Klk, ¿tienen turno mañana para un corte?</p>
            <p class="msg msg-out" data-i18n="chat.2">¡Claro! Mañana tengo 10:00 a.m., 2:30 p.m. o 5:00 p.m. con Luis. ¿Cuál te queda mejor?</p>
            <p class="msg msg-in" data-i18n="chat.3">La de las 5</p>
            <p class="msg msg-out" data-i18n="chat.4">Listo ✅ Corte mañana a las 5:00 p.m. con Luis. Te escribo un recordatorio una hora antes.</p>
          </div>
          <figcaption id="chat-caption" data-i18n="chat.caption">Ejemplo de una conversación con un bot de GG Pro</figcaption>
        </figure>'''

EXTRA_KEYS = {
    "es": {"svc.landing.opt1": "Solo la landing", "svc.setup": "de instalación (pago único)"},
    "en": {"svc.landing.opt1": "Landing page only", "svc.setup": "setup (one-time)"},
}


def build(svc):
    slug = svc["slug"]
    p = "svc." + slug
    es = flatten(svc, "es")
    en = flatten(svc, "en")
    es.update(EXTRA_KEYS["es"])
    en.update(EXTRA_KEYS["en"])
    d = svc["es"]

    benefits = "\n".join(
        f'''          <li>
            {t(f"{p}.b.{i}.t", es, "h3")}
            {t(f"{p}.b.{i}.d", es, "p")}
          </li>''' for i in range(1, len(d["benefits"]) + 1))
    examples = "\n".join(
        f'''          <article class="card example">
            {t(f"{p}.e.{i}.t", es, "h3")}
            {t(f"{p}.e.{i}.d", es, "p")}
          </article>''' for i in range(1, len(d["examples"]) + 1))
    includes = "\n".join(
        f'            {t(f"{p}.i.{i}", es, "li")}' for i in range(1, len(d["includes"]) + 1))
    faq = "\n".join(
        f'''        <details>
          {t(f"{p}.f.{i}.q", es, "summary")}
          {t(f"{p}.f.{i}.a", es, "p")}
        </details>''' for i in range(1, len(d["faq"]) + 1))
    others = "\n".join(
        f'          <li><a href="{o["slug"]}.html" data-i18n="svc.{o["slug"]}.name">{esc(o["es"]["name"])}</a></li>'
        for o in SERVICES if o["slug"] != slug)

    hero_side = CHAT if svc["chat"] else ""
    hero_cls = "container hero-grid" if svc["chat"] else "container"

    extra = json.dumps({"es": es, "en": en}, ensure_ascii=False, indent=1)

    page = f'''<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(es["meta.title"])}</title>
  <meta name="description" content="{esc(es["meta.description"])}">
  <meta property="og:title" content="{esc(es["meta.title"])}">
  <meta property="og:description" content="{esc(es["meta.description"])}">
  <meta property="og:type" content="website">
  <meta name="theme-color" content="#fafaf7">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <!-- Generado por tools/build_service_pages.py: edita el contenido allí, no aquí. -->
  <a class="skip" href="#main" data-i18n="skip">Saltar al contenido</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html" aria-label="GG Pro Automations">
        <span class="brand-mark" aria-hidden="true">GG</span>
        <span class="brand-name">GG Pro Automations</span>
      </a>
      <nav class="header-actions" aria-label="Idioma y demo">
        <div class="lang-switch" role="group" aria-label="Language / Idioma">
          <button type="button" data-lang="es" aria-pressed="true">ES</button>
          <button type="button" data-lang="en" aria-pressed="false">EN</button>
        </div>
        <a class="nav-link" href="../index.html#servicios" data-i18n="svc.nav.services">Servicios</a>
        <a class="nav-link" href="../index.html#precios" data-i18n="nav.pricing">Precios</a>
        <a class="btn btn-small" href="../index.html#demo" data-i18n="nav.demo">Probar demo</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero hero-svc">
      <div class="{hero_cls}">
        <div>
          <nav class="crumbs" aria-label="Ruta"><a href="../index.html" data-i18n="svc.home">Inicio</a> / <a href="../index.html#servicios" data-i18n="svc.nav.services">Servicios</a></nav>
          {t(f"{p}.name", es, "p", "eyebrow")}
          {t(f"{p}.title", es, "h1")}
          {t(f"{p}.lead", es, "p", "lead")}
          <div class="hero-cta">
            {wa_link("btn btn-wa", "svc", WA_ICON + t("svc.cta.wa", es))}
            <a class="btn btn-ghost" href="#precio" data-i18n="svc.cta.price">Ver precio</a>
          </div>
        </div>{hero_side}
      </div>
    </section>

    <section class="section section-alt" aria-labelledby="benefits-title">
      <div class="container">
        <h2 id="benefits-title" data-i18n="svc.benefits.title">{esc(es["svc.benefits.title"])}</h2>
        <ul class="features">
{benefits}
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="examples-title">
      <div class="container">
        <h2 id="examples-title" data-i18n="svc.examples.title">{esc(es["svc.examples.title"])}</h2>
        {t("svc.examples.note", es, "p", "lead section-lead")}
        <div class="grid grid-3">
{examples}
        </div>
      </div>
    </section>

    <section class="section section-alt" id="precio" aria-labelledby="price-title">
      <div class="container">
        <div class="svc-price">
          <div>
            {t(f"{p}.includes.title", es, "h2")}
            <ul class="check-list">
{includes}
            </ul>
          </div>
          <div>
            <h2 id="price-title" data-i18n="svc.price.title">{esc(es["svc.price.title"])}</h2>{price_block(svc, es)}
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="faq-title">
      <div class="container container-narrow">
        <h2 id="faq-title" data-i18n="svc.faq.title">{esc(es["svc.faq.title"])}</h2>
{faq}
      </div>
    </section>

    <section class="section cta-final">
      <div class="container container-narrow center">
        {t(f"{p}.cta.title", es, "h2")}
        {t("svc.cta.lead", es, "p", "lead")}
        {wa_link("btn", "svc", t("svc.cta.wa", es))}
        <h3 class="more-title" data-i18n="svc.more.title">{esc(es["svc.more.title"])}</h3>
        <ul class="niches more-list">
{others}
        </ul>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>© <span id="year">2026</span> GG Pro Automations</span>
      <span data-i18n="footer.location">Santiago · La Vega · República Dominicana</span>
    </div>
  </footer>

  <script>window.GG_I18N_EXTRA = {extra};</script>
  <script src="../main.js"></script>
</body>
</html>
'''
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{slug}.html").write_text(page, encoding="utf-8", newline="\n")
    print("ok", slug)


if __name__ == "__main__":
    for s in SERVICES:
        build(s)
