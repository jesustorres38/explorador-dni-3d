import { execSync } from 'node:child_process';
import { PARTS } from '../src/data/parts.js';
import { FAQ, SOURCES, DISCLAIMER } from '../src/data/faq.js';
import { escapeHtml } from '../src/utils/html.js';

const SIDES = [
  { side: 'front', title: 'Anverso del DNI', icon: 'flip_to_front' },
  { side: 'back', title: 'Reverso del DNI', icon: 'flip_to_back' },
];

/** Listado estático de todas las partes, para que buscadores y lectores sin JS vean el contenido. */
function partsGlossary() {
  return SIDES.map(
    ({ side, title, icon }) => `
        <details class="group rounded-2xl border border-surface-container-high/80 bg-surface-container-lowest/60 shadow-sm">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 hover:bg-surface-container-low/70 [&::-webkit-details-marker]:hidden">
            <h3 class="flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wide text-secondary">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">${icon}</span>${title}
              <span class="font-normal normal-case tracking-normal text-on-surface-variant">(${PARTS.filter((p) => p.side === side).length} partes)</span>
            </h3>
            <span class="material-symbols-outlined text-[22px] text-on-surface-variant transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
          </summary>
          <div class="grid gap-4 px-5 pb-5 pt-1 sm:grid-cols-2 xl:grid-cols-3">${PARTS.filter((p) => p.side === side)
            .map(
              (p) => `
            <article id="parte-${p.id}" class="rounded-2xl border border-surface-container-high/80 bg-surface-container-lowest p-5 shadow-sm">
              <div class="font-mono text-[11px] font-bold uppercase tracking-wide text-secondary">${escapeHtml(p.category)}</div>
              <h4 class="mt-0.5 text-base font-bold leading-tight text-primary">
                <a href="#${p.id}" data-part="${p.id}" class="hover:text-secondary">${escapeHtml(p.name)}</a>
              </h4>
              <p class="mt-2 text-sm leading-relaxed text-on-surface-variant"><strong class="font-semibold text-on-surface">Qué es:</strong> ${escapeHtml(p.what)}</p>
              <p class="mt-2 text-sm leading-relaxed text-on-surface-variant"><strong class="font-semibold text-on-surface">Para qué se usa:</strong> ${escapeHtml(p.usage)}</p>
            </article>`,
            )
            .join('')}
          </div>
        </details>`,
  ).join('');
}

/** Fecha (AAAA-MM-DD) del último commit que tocó el contenido; si no hay git, la de hoy. */
function lastModified() {
  try {
    const iso = execSync('git log -1 --format=%cI -- src/data index.html', { encoding: 'utf8' }).trim();
    if (iso) return iso.slice(0, 10);
  } catch {
    // sin git disponible
  }
  return new Date().toISOString().slice(0, 10);
}

const formatDate = (ymd) =>
  new Date(`${ymd}T12:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Preguntas frecuentes visibles (las mismas que van en el schema FAQPage). */
function faqList() {
  return FAQ.map(
    ({ part, q, a }) => `
          <details class="group rounded-2xl border border-surface-container-high/80 bg-surface-container-lowest/60 shadow-sm">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 hover:bg-surface-container-low/70 [&::-webkit-details-marker]:hidden">
              <h3 class="text-base font-bold leading-snug text-primary">${escapeHtml(q)}</h3>
              <span class="material-symbols-outlined text-[22px] text-on-surface-variant transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-5 pb-5 pt-1 text-sm leading-relaxed text-on-surface-variant">
              <p>${escapeHtml(a)}</p>
              <p class="mt-2"><a href="#${part}" data-part="${part}" class="font-semibold text-secondary hover:underline">Verlo en la tarjeta 3D</a></p>
            </div>
          </details>`,
  ).join('');
}

function sourcesList() {
  return SOURCES.map(
    ({ name, publisher, url }) => `
            <li>
              <a href="${url}" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary hover:text-secondary hover:underline">${escapeHtml(name)}</a>
              <span class="text-on-surface-variant">· ${escapeHtml(publisher)}</span>
            </li>`,
  ).join('');
}

/** llms.txt: resumen en Markdown del sitio para modelos de lenguaje (https://llmstxt.org). */
function llmsTxt(abs, updated) {
  const side = (s) =>
    PARTS.filter((p) => p.side === s)
      .map((p) => `- **${p.name}** (${p.category}). ${p.what} Para qué se usa: ${p.usage}`)
      .join('\n');
  return `# Partes del DNI español explicadas en 3D

> Explorador interactivo del DNI 4.0 español: un modelo 3D de la tarjeta que explica qué es y para qué sirve cada una de sus partes (número CAN, número de soporte, chip, zona MRZ, elementos de seguridad y datos del titular).

${DISCLAIMER}

- Web: ${abs('/')}
- Autor: Jesús Torres
- Última actualización: ${updated}

## Anverso del DNI

${side('front')}

## Reverso del DNI

${side('back')}

## Preguntas frecuentes

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

## Fuentes

${SOURCES.map(({ name, publisher, url }) => `- [${name}](${url}): ${publisher}`).join('\n')}
`;
}

/**
 * SEO en build: inserta el glosario, la URL canónica y genera robots.txt y sitemap.xml.
 * La URL pública sale de SITE_URL o, en Netlify, de la variable URL que define en cada build.
 */
export function seo(siteUrl) {
  const base = siteUrl.replace(/\/+$/, '');
  const abs = (path) => (base ? `${base}${path}` : path);
  const updated = lastModified();

  return {
    name: 'seo',
    transformIndexHtml(html) {
      html = html
        .replace('<!--seo:parts-->', partsGlossary())
        .replace('<!--seo:faq-->', faqList())
        .replace('<!--seo:sources-->', sourcesList())
        .replaceAll('<!--seo:disclaimer-->', escapeHtml(DISCLAIMER))
        .replace('<!--seo:updated-->', `<time datetime="${updated}">${formatDate(updated)}</time>`);
      // Sin dominio conocido (dev local) no se emiten etiquetas que necesitan URL absoluta
      if (!base) return html;

      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': abs('/#webpage'),
            name: 'Explorador interactivo del DNI español',
            url: abs('/'),
            inLanguage: 'es',
            dateModified: updated,
            citation: SOURCES.map(({ name, url }) => ({ '@type': 'CreativeWork', name, url })),
            description:
              'Modelo 3D interactivo del DNI 4.0 español que explica qué es y para qué sirve cada una de sus partes.',
            image: abs('/og-image.png'),
            about: { '@type': 'Thing', name: 'Documento Nacional de Identidad (DNI) de España' },
            author: {
              '@type': 'Person',
              name: 'Jesús Torres',
              sameAs: ['https://github.com/jesustorres38', 'https://www.linkedin.com/in/jesustorres38/'],
            },
          },
          {
            '@type': 'FAQPage',
            '@id': abs('/#faq'),
            inLanguage: 'es',
            isPartOf: { '@id': abs('/#webpage') },
            mainEntity: FAQ.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          },
        ],
      };
      return {
        html,
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: abs('/') }, injectTo: 'head' },
          meta({ property: 'og:url', content: abs('/') }),
          meta({ property: 'og:image', content: abs('/og-image.png') }),
          meta({ property: 'og:image:width', content: '1200' }),
          meta({ property: 'og:image:height', content: '630' }),
          meta({ property: 'og:image:alt', content: 'Explorador interactivo del DNI español en 3D' }),
          meta({ name: 'twitter:image', content: abs('/og-image.png') }),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(jsonLd), injectTo: 'head' },
        ],
      };
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${abs('/sitemap.xml')}\n` : ''}`,
      });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(abs, updated) });
      if (base) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${abs('/')}</loc>
    <lastmod>${updated}</lastmod>
  </url>
</urlset>
`,
        });
      }
    },
  };
}
