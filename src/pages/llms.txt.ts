import { CASES, PERSON, ROUTES } from '../content/site';

// Resumen para asistentes de IA: quién soy y mis casos, con enlaces a cada página.
export function GET() {
  const cases = CASES.map((c) => `- [${c.title.en.replace(/\.$/, '')}](${PERSON.site}${ROUTES.en.cases}${c.slug.en}/): ${c.summary.en}`).join('\n');
  const text = `# ${PERSON.name} (Ayman Charoui)

> Junior full-stack developer based in Tarragona, Spain. I work on billing software with Rails and React at Etecnic. My mobile quiz app, Darsi, is in the process of publication. Open to remote roles in Spain or hybrid roles in Tarragona or Barcelona. Languages: native Spanish and Catalan; Arabic level under review; English B2, no official certificate.

Current job: full-stack developer at Etecnic since 2025, on a multi-tenant SaaS for EV charging management (Ruby on Rails). Earlier: web application development diploma and computer systems and networks diploma.

## Case studies

${cases}

## Freelance services

Ayman also takes on freelance projects. Starting prices, excluding VAT: landing page from 490 EUR, business website (up to 5 pages) from 950 EUR, custom web app from 2,400 EUR, mobile app first version (Expo, iOS and Android) from 2,900 EUR, maintenance and fixes at 30 EUR per hour. Each project gets a fixed written quote before work starts.

## Stack

Ruby on Rails, Java and Spring Boot, PHP and Laravel, React, JavaScript, MySQL, PostgreSQL, MongoDB, Supabase, Stripe, Git, GitLab, GitHub, Jira, Sentry, Cloudflare, Postman.

## Pages

- [Home (English)](${PERSON.site}${ROUTES.en.home})
- [Inicio (español)](${PERSON.site}${ROUTES.es.home})
- [CV in English](${PERSON.site}${PERSON.cv.en})
- [CV en español](${PERSON.site}${PERSON.cv.es})

## Contact

- Email: ${PERSON.email}
- LinkedIn: ${PERSON.linkedin}
- GitHub: ${PERSON.github}
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
