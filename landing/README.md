# Landing page — GG Pro Automations

Página estática (HTML + CSS + JS, sin dependencias ni build), bilingüe ES/EN, con QR de demo hacia el bot de WhatsApp.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura y textos en español (por defecto). |
| `styles.css` | Estilos minimalistas, responsive. |
| `main.js` | Traducciones ES/EN, selector de idioma y enlaces de WhatsApp. |
| `qr-demo.svg` | QR que abre `wa.me/18494493289` con el mensaje "Hola, quiero probar el bot de GG Pro Automations". |
| `favicon.svg` | Ícono "GG". |

## Idioma

- Por defecto español; si el navegador está en inglés, abre en inglés.
- La elección del visitante se recuerda (localStorage).
- Enlace directo en inglés: `https://tudominio.com/?lang=en`.
- Para editar textos: cambia las claves en `translations.es` / `translations.en` dentro de `main.js`.

## Cambiar el número de WhatsApp

1. En `main.js`, cambia `WHATSAPP_NUMBER` (solo dígitos, con código de país, ej. `18091234567`).
2. En `index.html`, reemplaza `18494493289` en los `href` (respaldo si el JS no carga).
3. Regenera el QR:

```powershell
python -m pip install --user segno
python -c "import segno,urllib.parse; u='https://wa.me/18494493289?text='+urllib.parse.quote('Hola, quiero probar el bot de GG Pro Automations'); segno.make(u,error='m').save('qr-demo.svg',scale=10,border=2,dark='#111111',xmldecl=False,title='QR demo WhatsApp')"
```

Después, agrega `viewBox="0 0 W H"` a la etiqueta `<svg>` (W y H = los valores de `width`/`height`) para que escale bien.

## Publicar

Sube el contenido de esta carpeta tal cual a la raíz del sitio (Hostinger → Administrador de archivos → `public_html`, o arrastra la carpeta a Netlify Drop / GitHub Pages). No requiere servidor ni base de datos.
