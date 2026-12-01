# CLAUDE.md

Guía para Claude al trabajar en este proyecto. Léela antes de proponer o escribir código.

## Qué es el proyecto

Plataforma **multi-negocio** de automatización de ventas y fidelización para negocios de servicio. El cliente final escanea un **código QR** (tarjeta de presentación o local), se abre el **chatbot del negocio en WhatsApp** y desde ahí agenda, reprograma, cancela y recibe recordatorios. El negocio, por su lado, da **seguimiento automático** a cada cliente para que vuelva y compre más veces.

**Problema que resuelve:** los negocios pierden clientes y ventas porque no contestan rápido, no dan seguimiento a quien ya vino y no tienen un registro organizado de clientes.

## Piloto

- **Zona:** Santiago y La Vega, República Dominicana.
- **Nichos:**
  1. Barberías (clientes principalmente hombres)
  2. Salones de belleza (clientes principalmente mujeres)
  3. Consultorios médicos
  4. Oficinas de abogados
- En los cuatro ya se usan tarjetas de presentación, así que el QR entra sin cambiar su forma de trabajar.
- **Futuro:** otros negocios de servicio (mantenimiento a domicilio, talleres, restaurantes) y negocios de productos con seguimiento (vehículos, electrodomésticos). El diseño no debe cerrar esa puerta.

## Modelo de operación

- **Una sola aplicación multi-negocio (multi-tenant).** Los perfiles de negocio se crean a partir de **plantillas por tipo** (barbería, salón, consultorio, abogado…).
- **En el piloto la configuración la hace el administrador de la plataforma**, no el negocio: perfil, servicios, horarios, mensajes y reglas de seguimiento. No hay autoregistro en las primeras versiones.
- **Configuración caso por caso:** cada negocio y cada profesional decide cómo atiende (presencial, llamada, videollamada) y qué seguimiento quiere. **Esta flexibilidad es la clave del producto**: preferir configuración por datos antes que lógica fija en el código.
- **Panel para el negocio:** agenda, clientes, conversaciones, campañas y métricas.
- **El cliente final no descarga nada:** QR → WhatsApp. Más adelante, opcional: página web del negocio o app para clientes frecuentes.
- **Autoregistro de negocios:** etapa posterior, cuando las plantillas estén probadas.

## Usuarios y roles

| Rol | Qué hace |
|---|---|
| **Administrador de la plataforma** (el dueño del proyecto) | Crea y configura los negocios, plantillas y reglas. Ve todo. |
| **Dueño / administrador del negocio** | Ve todo su negocio: personal, citas, clientes, resultados. |
| **Personal / profesional** (barbero, estilista, doctor, abogado) | Maneja su disponibilidad y ve sus citas. |
| **Cliente final** | Agenda y se comunica con el negocio por el chatbot de WhatsApp. |

Los permisos deben aislar estrictamente los datos de cada negocio: un negocio nunca ve datos de otro, y un profesional solo ve lo que su rol permite.

## Alcance — Versión 1: atención y agenda

- Chatbot con IA en WhatsApp que responde preguntas básicas (servicios, precios, horarios, ubicación) y **agenda revisando la disponibilidad real**.
- Código QR por negocio y, opcionalmente, por profesional (p. ej. cada barbero con su QR, que abre el chat con ese profesional preseleccionado).
- Calendario por persona con su horario de trabajo.
- Interruptor de disponibilidad para bloquear horas o días (diligencias, vacaciones, enfermedad).
- Servicios configurables con duración y precio.
- Tipos de cita configurables por profesional: presencial, llamada o videollamada.
- Confirmación al agendar y recordatorios antes de la cita.
- Reprogramar y cancelar desde el mismo chat.

**Fuera de V1** (no construir salvo que se pida): campañas de seguimiento/fidelización automatizadas, métricas avanzadas, autoregistro de negocios, web o app para clientes, pagos.

## Reglas de dominio importantes

- **La disponibilidad es la fuente de verdad.** El bot nunca confirma una cita sin verificar el horario del profesional, sus bloqueos y las citas existentes, considerando la duración del servicio. Evitar dobles reservas (manejar concurrencia).
- **La IA no inventa datos.** Servicios, precios, horarios y ubicación salen de la configuración del negocio. Si no sabe algo, lo dice y ofrece contactar al negocio. Las acciones (agendar, reprogramar, cancelar) se ejecutan mediante herramientas/funciones del backend, no con texto libre del modelo.
- **Zona horaria:** `America/Santo_Domingo` (UTC−4, sin horario de verano). Guardar fechas en UTC y mostrarlas en hora local.
- **Idioma:** español dominicano, tono cercano y profesional, adaptable por negocio (una barbería habla distinto a un consultorio).
- **Teléfonos:** formato E.164 (RD: +1 809/829/849).
- **Datos sensibles:** consultorios médicos y oficinas de abogados manejan información confidencial. No pedir ni guardar en el chat más datos de los necesarios para agendar (no diagnósticos ni detalles del caso), y nunca exponerlos en logs.
- **WhatsApp:** respetar las reglas de la plataforma (ventana de 24 h; fuera de ella solo plantillas aprobadas para recordatorios y seguimientos; respetar cuando un cliente pide no recibir mensajes).

## Stack técnico

Aún **no definido**. Antes de elegir tecnologías o crear la estructura del proyecto, proponer opciones con sus costos y confirmarlas con el usuario. Criterios: **bajo presupuesto**, operado por una sola persona, fácil de mantener, y que soporte multi-negocio desde el inicio.

Cuando se decida, documentar aquí: lenguaje y framework, base de datos, proveedor de WhatsApp, modelo de IA, hosting, y los comandos para instalar, correr y probar.

## Cómo trabajar en este proyecto

- Responder y documentar en **español**. Código (nombres de variables, funciones) en inglés salvo que se decida otra cosa.
- Priorizar lo que pide la Versión 1; no adelantar funciones de etapas posteriores.
- Diseñar con plantillas y configuración por negocio en mente: si algo varía entre barbería, salón, consultorio y abogado, debe ser configurable, no un `if` por nicho.
- Mantener las cosas simples y baratas de operar.
