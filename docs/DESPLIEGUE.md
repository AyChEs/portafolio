# Despliegue en Cloudflare Pages

Cloudflare Pages compila el sitio con Node 22, `npm run build` y `dist/` como directorio estático. La función de middleware solo selecciona el idioma al entrar por la raíz. El email de contacto usa un enlace `mailto:`.

El dominio canónico de esta revisión es `https://portafolio-5sn.pages.dev`. Si se activa un dominio propio, hay que alinear `astro.config.mjs`, `PERSON.site`, la raíz estática y `robots.txt` antes de enviar el sitemap.

`PUBLIC_CF_BEACON_TOKEN` sigue siendo opcional para Cloudflare Web Analytics. Las credenciales del formulario anterior ya no intervienen en el build ni en las funciones. La configuración de Cloudflare permanece pendiente de aprobación para publicar.
