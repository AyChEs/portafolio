# Portafolio de Ayman Charoui

Portafolio bilingüe para candidaturas full-stack junior. Darsi abre los casos como producto propio en proceso de publicación. Etecnic aporta experiencia en producción.

## Ejecutar y verificar

Con Node.js 22.12 o posterior:

```bash
npm ci
npm run dev
npm run check
npm run build
npx playwright install chromium
npm run audit
npm run lhci:mobile
```

Astro genera la web estática en `dist/`. Las rutas públicas incluyen `/en/`, `/es/`, los seis casos en ambos idiomas, el aviso legal, el CV y `llms.txt`. Cloudflare Pages conserva la selección de idioma en la raíz. El formulario de contacto envía con Turnstile y Resend cuando están configurados (`PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`). Sin esas variables abre un borrador en la aplicación de correo.

## Diseño y recursos

- Tinta, gris y azul eléctrico. El terminal de portada es una ilustración original generada con OpenAI ImageGen para este portafolio. La textura de grano es propia.
- [Inter Tight](docs/terceros/inter-tight-OFL.txt) e [IBM Plex Mono](docs/terceros/ibm-plex-mono-OFL.txt), SIL Open Font License 1.1.
- [Lenis](docs/terceros/lenis-MIT.txt), MIT. [GSAP y ScrollTrigger](https://gsap.com/community/standard-license/), licencia estándar de GSAP. El motion se activa después de empezar a desplazarse, en escritorio y con movimiento permitido.
- Las pantallas de Darsi proceden de su repositorio. LaComu, Joves Units, Zellige y CineFlow reutilizan las capturas del portafolio anterior. En Etecnic se indica que no hay una captura autorizada y el caso conserva el diagrama explicativo.
- El teléfono usa planos CSS 3D sobre las capturas originales. El teclado recupera la distribución original y los iconos de [Devicon](docs/terceros/devicon-LICENSE.txt) (MIT), [Simple Icons](docs/terceros/simple-icons-LICENSE.md) (CC0) y [DBX Studio](docs/terceros/dbx-NOTA.txt) (Apache 2.0). Las marcas pertenecen a sus titulares.
- Teclado 3D original del portafolio con [Three.js](docs/terceros/three-LICENSE.txt) (MIT), cargado bajo demanda en escritorio y móvil. La versión CSS, con la misma distribución de 8 columnas, cubre el foco de teclado y los equipos sin WebGL.

## Tarifas

Los precios de la sección de tarifas son de partida y sin IVA. Se fijaron por debajo de los rangos publicados en 2026 para España: landing de 600 a 1.500 € y web corporativa de 800 a 2.500 € ([bierzoseo](https://bierzoseo.com/cuanto-cuesta-una-pagina-web/)), media de 50 €/h en desarrollo según freelancermap ([proposalforge](https://www.proposalforge.es/es/blog/cuanto-cobrar-pagina-web-2026)), 25–45 €/h en perfiles junior-mid ([FreelanceConnect](https://freelanceconnect.es/comunidad/cuanto-cobra-un-desarrollador-freelance-en-espana-en-2026-tarifas-por-especialidad/)) y MVP móvil freelance desde 1.500 € ([Adrián Pozo](https://www.adrianpozo.es/blog/cuanto-cuesta-crear-app-espana-2026)).
