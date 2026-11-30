import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  /** URL absoluta quando há domínio; relativa enquanto não há (nunca um domínio de exemplo). */
  abs(path: string): string {
    return SITE.url ? `${SITE.url}${path}` : path;
  }

  apply(page: PageSeo): void {
    const image = this.abs(page.image ?? '/og-image.jpg');
    this.title.setTitle(page.title);
    const tags: Record<string, string> = {
      description: page.description,
      robots: SITE.launched ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
      'theme-color': SITE.themeColor,
      'twitter:card': 'summary_large_image',
      'twitter:title': page.title,
      'twitter:description': page.description,
      'twitter:image': image,
    };
    for (const [name, content] of Object.entries(tags)) this.meta.updateTag({ name, content });

    const og: Record<string, string> = {
      'og:type': 'website',
      'og:locale': SITE.locale,
      'og:site_name': SITE.name,
      'og:title': page.title,
      'og:description': page.description,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': `${SITE.name}, clínica médica em Piatã, Salvador`,
    };
    if (SITE.url) og['og:url'] = this.abs(page.path);
    for (const [property, content] of Object.entries(og)) this.meta.updateTag({ property, content });

    this.setCanonical(page.path);
  }

  private setCanonical(path: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!SITE.url) {
      link?.remove(); // TODO: canonical quando houver domínio
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = this.abs(path);
  }

  setJsonLd(id: string, data: object): void {
    let script = this.doc.head.querySelector<HTMLScriptElement>(`script[data-jsonld="${id}"]`);
    if (!script) {
      script = this.doc.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-jsonld', id);
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }

  removeJsonLd(id: string): void {
    this.doc.head.querySelector(`script[data-jsonld="${id}"]`)?.remove();
  }
}
