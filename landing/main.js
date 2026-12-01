(function () {
  "use strict";

  // Número del bot demo / contacto (formato wa.me: solo dígitos, con código de país).
  var WHATSAPP_NUMBER = "18494493289";

  var translations = {
    es: {
      "meta.title": "GG Pro Automations — Bots de WhatsApp que agendan y dan seguimiento",
      "meta.description": "Bots de WhatsApp para negocios en República Dominicana: agendan citas, envían recordatorios y dan seguimiento para que tus clientes vuelvan.",
      "wa.demo": "Hola, quiero probar el bot de GG Pro Automations",
      "wa.contact": "Hola, me interesa un bot de WhatsApp para mi negocio",

      "skip": "Saltar al contenido",
      "nav.demo": "Probar demo",

      "hero.eyebrow": "Automatización por WhatsApp · República Dominicana",
      "hero.title": "Tu negocio contesta, agenda y da seguimiento. Solo.",
      "hero.lead": "Creamos bots de WhatsApp que atienden a tus clientes al instante, agendan citas según tu disponibilidad real y les escriben a tiempo para que vuelvan.",
      "hero.cta": "Pruébalo ahora",
      "hero.cta2": "Hablar con nosotros",

      "problem.title": "Cada mensaje sin responder es un cliente que se va.",
      "problem.1.t": "Respuestas tarde",
      "problem.1.d": "Mientras atiendes, los mensajes se acumulan y el cliente termina agendando en otro lado.",
      "problem.2.t": "Sin seguimiento",
      "problem.2.d": "El cliente vino una vez y nadie le volvió a escribir. Esa segunda venta se pierde.",
      "problem.3.t": "Sin registro",
      "problem.3.d": "Citas en libretas y chats sueltos: no sabes quién vino, cuándo ni qué compró.",

      "how.title": "Cómo funciona",
      "how.1.t": "Escanea el QR",
      "how.1.d": "En tu tarjeta de presentación, en el local o en tus redes. El cliente no descarga nada.",
      "how.2.t": "Se abre WhatsApp",
      "how.2.d": "El bot responde al instante: servicios, precios, horarios y ubicación de tu negocio.",
      "how.3.t": "Agenda y vuelve",
      "how.3.d": "Reserva su cita, recibe recordatorios y, más adelante, un mensaje para volver.",

      "features.title": "Lo que hace tu bot",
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
      "f.6.t": "Habla como tu negocio",
      "f.6.d": "Español dominicano, cercano y profesional. Una barbería no habla igual que un consultorio.",

      "niches.title": "Hecho para negocios de servicio",
      "niches.1": "Barberías",
      "niches.2": "Salones de belleza",
      "niches.3": "Consultorios médicos",
      "niches.4": "Oficinas de abogados",
      "niches.more": "y más negocios de servicio",

      "demo.eyebrow": "Demo en vivo",
      "demo.title": "Pruébalo tú mismo, ahora.",
      "demo.lead": "Escanea el código con la cámara de tu celular y habla con nuestro bot como si fueras un cliente. Pide una cita y mira cómo responde.",
      "demo.button": "Abrir el bot en WhatsApp",
      "demo.note": "¿Estás en el celular? Toca el botón: no puedes escanear tu propia pantalla.",
      "demo.caption": "Apunta la cámara aquí",
      "demo.qrAlt": "Código QR que abre el chat de WhatsApp con el bot demo de GG Pro Automations",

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
      "faq.5.a": "Depende del tamaño de tu negocio y de lo que necesites. Escríbenos y te preparamos una propuesta.",

      "cta.title": "¿Listo para que tu negocio no pierda ni un cliente más?",
      "cta.lead": "Cuéntanos de tu negocio y lo dejamos funcionando.",
      "cta.button": "Escríbenos por WhatsApp",

      "footer.location": "Santiago · La Vega · República Dominicana"
    },

    en: {
      "meta.title": "GG Pro Automations — WhatsApp bots that book and follow up",
      "meta.description": "WhatsApp bots for businesses in the Dominican Republic: they book appointments, send reminders and follow up so your customers come back.",
      "wa.demo": "Hi, I'd like to try the GG Pro Automations bot",
      "wa.contact": "Hi, I'm interested in a WhatsApp bot for my business",

      "skip": "Skip to content",
      "nav.demo": "Try the demo",

      "hero.eyebrow": "WhatsApp automation · Dominican Republic",
      "hero.title": "Your business replies, books and follows up. On its own.",
      "hero.lead": "We build WhatsApp bots that answer your customers instantly, book appointments based on your real availability and message them at the right time so they come back.",
      "hero.cta": "Try it now",
      "hero.cta2": "Talk to us",

      "problem.title": "Every unanswered message is a customer walking away.",
      "problem.1.t": "Slow replies",
      "problem.1.d": "While you're working, messages pile up and the customer ends up booking somewhere else.",
      "problem.2.t": "No follow-up",
      "problem.2.d": "The customer came once and nobody wrote back. That second sale is lost.",
      "problem.3.t": "No records",
      "problem.3.d": "Appointments in notebooks and scattered chats: you don't know who came, when or what they bought.",

      "how.title": "How it works",
      "how.1.t": "Scan the QR",
      "how.1.d": "On your business card, at your shop or on social media. Customers don't download anything.",
      "how.2.t": "WhatsApp opens",
      "how.2.d": "The bot answers instantly: your services, prices, hours and location.",
      "how.3.t": "Book and come back",
      "how.3.d": "They book, get reminders and, later on, a message inviting them back.",

      "features.title": "What your bot does",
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
      "f.6.t": "Speaks like your business",
      "f.6.d": "Friendly and professional. A barbershop doesn't sound like a doctor's office.",

      "niches.title": "Built for service businesses",
      "niches.1": "Barbershops",
      "niches.2": "Beauty salons",
      "niches.3": "Medical practices",
      "niches.4": "Law offices",
      "niches.more": "and more service businesses",

      "demo.eyebrow": "Live demo",
      "demo.title": "Try it yourself, right now.",
      "demo.lead": "Scan the code with your phone camera and chat with our bot as if you were a customer. Ask for an appointment and see how it replies.",
      "demo.button": "Open the bot in WhatsApp",
      "demo.note": "On your phone? Tap the button — you can't scan your own screen.",
      "demo.caption": "Point your camera here",
      "demo.qrAlt": "QR code that opens a WhatsApp chat with the GG Pro Automations demo bot",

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
      "faq.5.a": "It depends on the size of your business and what you need. Message us and we'll prepare a proposal.",

      "cta.title": "Ready to stop losing customers?",
      "cta.lead": "Tell us about your business and we'll get it running.",
      "cta.button": "Message us on WhatsApp",

      "footer.location": "Santiago · La Vega · Dominican Republic"
    }
  };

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
