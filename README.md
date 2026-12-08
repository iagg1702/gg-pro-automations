# Landing page — GG Pro Automations

Página estática (HTML + CSS + JS, sin dependencias ni build), bilingüe ES/EN, con QR de demo hacia el bot de WhatsApp.

> **Ahora apunta al número de prueba de Meta (+1 555 631 8238).** Ese número solo le responde a los celulares registrados en la app de Meta (máx. 5). **No subir esta versión a Hostinger.** Cuando el número real (849-588-3289) esté conectado a la API, volver a poner `18495883289` en los mismos archivos y regenerar el QR.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura y textos en español (por defecto). |
| `styles.css` | Estilos minimalistas, responsive. |
| `main.js` | Traducciones ES/EN, selector de idioma y enlaces de WhatsApp. |
| `qr-demo.svg` | QR que abre `wa.me/15556318238` con el mensaje "Hola, quiero probar el bot de GG Pro Automations". |
| `favicon.svg` | Ícono "GG". |

## Idioma

- Por defecto español; si el navegador está en inglés, abre en inglés.
- La elección del visitante se recuerda (localStorage).
- Enlace directo en inglés: `https://tudominio.com/?lang=en`.
- Para editar textos: cambia las claves en `translations.es` / `translations.en` dentro de `main.js`.

## Cambiar el número de WhatsApp

1. En `main.js`, cambia `WHATSAPP_NUMBER` (solo dígitos, con código de país, ej. `18091234567`).
2. En `index.html`, reemplaza `15556318238` en los `href` (respaldo si el JS no carga).
3. Regenera el QR:

```powershell
python -m pip install --user segno
python -c "import segno,urllib.parse; u='https://wa.me/15556318238?text='+urllib.parse.quote('Hola, quiero probar el bot de GG Pro Automations'); segno.make(u,error='m').save('qr-demo.svg',scale=10,border=2,dark='#111111',xmldecl=False,title='QR demo WhatsApp')"
```

Después, agrega `viewBox="0 0 W H"` a la etiqueta `<svg>` (W y H = los valores de `width`/`height`) para que escale bien.

## Publicación actual

- **Sitio:** https://open-ivory-dragonfly-48.hostingersite.com (subdominio temporal de Hostinger; conecta tu dominio propio desde hPanel cuando lo tengas).
- **Repositorio:** https://github.com/iagg1702/gg-pro-automations
  - `main`: todo el proyecto.
  - `site`: solo el contenido de `landing/` (lo que va en `public_html`).

## Actualizar el sitio

1. Haz commit de tus cambios en `main` y genera la rama `site` desde `landing/`:

```powershell
git push origin main
git subtree split --prefix landing -b site
git push origin site --force
```

2. Sube el contenido a `public_html`. Tienes dos formas:
   - **Recomendada (una sola vez):** en hPanel → Sitios web → Administrar → Avanzado → Git, conecta GitHub y elige el repo `gg-pro-automations`, rama `site`. Desde ahí cada push se publica solo.
   - **Manual:** comprime los archivos de `landing/` y súbelos con el Administrador de archivos de Hostinger a `public_html`, reemplazando los anteriores.

No requiere servidor ni base de datos.

## Páginas de servicio (`servicios/`)

`servicios/*.html` (landing, whatsapp, instagram, correos, bots-internos) **se generan** con
`tools/build_service_pages.py`, que está en la raíz del repo y no se sube al hosting. Para cambiar textos, precios,
ejemplos o preguntas de una página, edita el diccionario `SERVICES` de ese script y vuelve a generar:

```
python tools/build_service_pages.py
```

Cada página usa `../styles.css` y `../main.js`; sus textos ES/EN van en `window.GG_I18N_EXTRA`, que `main.js`
une con sus propias traducciones. Si cambias un precio, cámbialo también en `index.html` y en los mensajes `wa.plan*` de `main.js`.
