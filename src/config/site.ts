/**
 * Site configuration — the one file to edit for names, links and options.
 * (Replaces _config.yml from the old al-folio site.)
 */

/** A simple navigation link. */
export type NavLeaf = { label: string; href: string };
/** A dropdown group (max 2 levels: group → item). */
export type NavDropdown = { label: string; children: NavLeaf[] };
/** A top-level nav entry — either a plain link or a dropdown group. */
export type NavItem = NavLeaf | NavDropdown;

export const site = {
  // ─── Deployment (set in astro.config.mjs — don't edit here) ───────────────
  url: import.meta.env.SITE.replace(/\/$/, ''),
  base: import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, ''),

  // ─── Identity ──────────────────────────────────────────────────────────────

  /** Shown in the browser tab and as the big heading on the about page. */
  title: 'Alexandros Kontogiannis',
  /** Used in search-engine meta tags. */
  description:
    'Alexandros Kontogiannis — Assistant Research Professor of Physics-based Machine Learning, University of Cambridge.',
  lang: 'en',

  author: {
    /** Shown in the navbar, page titles and footer. */
    name: 'Alexandros Kontogiannis',
    email: 'ak2239@cam.ac.uk',
    /** Profile photo, in public/assets/img/. */
    avatar: '/assets/img/my_pic.jpg',
    /** Line under your name on the about page (HTML allowed). */
    subtitle: 'Assistant Research Professor of Physics-based Machine Learning at Cambridge University',
    /** Block under the profile photo (HTML allowed). */
    moreInfo: `<p>Hopkinson Lab (ISO-40)</p>
      <p>CUED Trumpington Street</p>
      <p>Cambridge CB2 1PZ UK</p>
      <p>ak2239@cam.ac.uk</p>`,
  },

  // ─── Social links (about page) — leave undefined to hide ───────────────────

  socials: {
    email: 'ak2239@cam.ac.uk' as string | undefined,
    /** Google Scholar ID — the part after `user=` in your Scholar URL. */
    scholar_userid: 'GnJLoR8AAAAJ' as string | undefined,
    orcid_id: '0000-0001-6353-3427' as string | undefined,
    /** The part after linkedin.com/in/ in your profile URL. */
    linkedin_username: 'alex-kontogiannis' as string | undefined,
    work_url: 'http://www.eng.cam.ac.uk/profiles/ak2239' as string | undefined,
    github_username: undefined as string | undefined,
    researchgate_username: undefined as string | undefined,
    arxiv_id: undefined as string | undefined,
    x_username: undefined as string | undefined,
    /** Path to a CV PDF in public/assets/pdf/, e.g. '/assets/pdf/cv.pdf'. */
    cv_pdf: undefined as string | undefined,
  },

  // ─── Navigation ────────────────────────────────────────────────────────────

  navbar: {
    /** Links in the top bar. `href` is relative to the site root. */
    items: [
      { label: 'about', href: '/' },
      { label: 'projects', href: '/projects/' },
      { label: 'publications', href: '/publications/' },
      { label: 'bio', href: '/cv/' },
    ] as NavItem[],
  },

  // ─── Footer ────────────────────────────────────────────────────────────────

  footer: {
    /** Text after "© year Name." (HTML allowed). Empty string to hide. */
    text: `Powered by <a href="https://astro.build/" target="_blank" rel="noopener noreferrer">Astro</a>
      with the <a href="https://github.com/dadangnh/as-folio" target="_blank" rel="noopener noreferrer">as-folio</a> theme.
      Hosted by <a href="https://pages.github.com/" target="_blank" rel="noopener noreferrer">GitHub Pages</a>.`,
    /** Show "Last updated" (the build date). */
    lastUpdated: true,
    /** Path to an impressum/legal page. Leave undefined to hide. */
    impressum: undefined as string | undefined,
    /** 'sticky' (always visible) | 'normal' (end of page) | 'hidden'. */
    position: 'sticky' as 'sticky' | 'normal' | 'hidden',
  },

  // ─── Bio / CV page (content lives in src/data/cv.yml) ─────────────────────

  cv: {
    /** Page heading. */
    title: 'bio',
    /** PDF for the download icon, e.g. '/assets/pdf/cv.pdf'. Undefined hides it. */
    pdfPath: undefined as string | undefined,
  },

  // ─── About page sections ──────────────────────────────────────────────────

  announcements: {
    /** Show the news list on the about page (items in src/content/announcements/). */
    enabled: true,
    /** Scroll inside the box when there are more than 3 items. */
    scrollable: true,
    /** Max news items on the about page (undefined = all). The /news/ page shows all. */
    limit: 5 as number | undefined,
  },

  selectedPapers: {
    /** Show papers marked `selected = {true}` in papers.bib on the about page. */
    enabled: true,
  },

  // ─── Features ─────────────────────────────────────────────────────────────

  features: {
    /** ⌘K / Ctrl+K search. */
    search: true,
    /** Smooth page-to-page animations. */
    viewTransitions: true,
  },

  // ─── Social previews (Open Graph) ─────────────────────────────────────────

  og: {
    enabled: true,
    /** Default preview image (path in public/), e.g. '/assets/img/my_pic.jpg'. */
    image: '/assets/img/my_pic.jpg' as string,
  },

  // ─── Publications (content lives in src/data/papers.bib) ──────────────────

  publications: {
    description: 'journal papers, review papers, conference papers & drafts, patents, and theses',
    /**
     * Headings on the publications page, in order. Each entry in papers.bib
     * goes under the heading whose `key` matches its `section` field.
     * Remove this list (set to []) to group by year instead.
     */
    sections: [
      { key: 'journal', label: 'journal papers' },
      { key: 'review', label: 'review papers' },
      { key: 'conference', label: 'conference papers & drafts' },
      { key: 'patent', label: 'patent' },
      { key: 'phd', label: 'phd thesis' },
      { key: 'diploma', label: 'diploma thesis' },
    ],
    /** Altmetric / Dimensions badges (also need `altmetric`/`dimensions` set per entry). */
    badges: {
      altmetric: true,
      dimensions: true,
    },
    /** Authors shown before "and N more authors" (undefined = show all). */
    maxAuthorLimit: 4 as number | undefined,
    /** Show the preview image / abbreviation badge next to each entry. */
    thumbnails: true,
    /** Your last name — shown in italics in author lists. */
    authorLastName: 'Kontogiannis',
    /** Folder (in public/) for `preview = {...}` images. */
    previewDir: '/assets/img/publication_preview/',
    /** Folder (in public/) for `pdf = {...}` files. */
    pdfDir: '/assets/pdf/',
    labels: {
      abstract: 'Abs',
      bibtex: 'Bib',
      supp: 'Supp',
      searchPlaceholder: 'Search publications…',
      noResults: 'No publications match your search.',
    },
  },

  // ─── Projects page ────────────────────────────────────────────────────────

  pages: {
    projects: {
      /** Text under the "projects" heading. */
      description: '',
    },
  },

  // ─── Colours ──────────────────────────────────────────────────────────────

  theme: {
    /** 'light' | 'dark' | 'system' (follows the visitor's OS setting). */
    default: 'system' as 'light' | 'dark' | 'system',
    /**
     * Accent colour for links, active nav items and badges. 'auto' = theme default
     * (purple in light mode, cyan in dark mode). Example: { light: '#0076df', dark: '#68c0d9' }
     */
    color: {
      light: 'auto' as string,
      dark: 'auto' as string,
      hoverLight: 'auto' as string,
      hoverDark: 'auto' as string,
    },
  },
} as const;

export type SiteConfig = typeof site;
