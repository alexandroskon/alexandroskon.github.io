import { useMemo, useState } from 'react';

import type { BibEntry } from '../../utils/bibtex';
import {
  byDateDesc,
  getAuthors,
  getBoolField,
  getCleanBibtex,
  getTitle,
  getVenue,
  getYear,
} from '../../utils/bibtex';
import { BadgeSet } from './BadgeSet';

interface Labels {
  abstract?: string;
  bibtex?: string;
  supp?: string;
  searchPlaceholder?: string;
  noResults?: string;
}

interface Section {
  /** Value of the `section` field in papers.bib. */
  key: string;
  /** Heading shown on the page. */
  label: string;
}

interface Props {
  entries: BibEntry[];
  /** Headings to group by (in order). Entries are grouped by year when empty. */
  sections?: Section[];
  maxAuthorLimit?: number;
  showThumbnails?: boolean;
  /** Last name to italicise in author lists (case-insensitive). */
  authorLastName?: string;
  previewDir?: string;
  pdfDir?: string;
  labels?: Labels;
  /** site.base — used to link to the individual publication pages. */
  detailBase: string;
  badges?: { altmetric: boolean; dimensions: boolean };
}

/** Use a full URL as-is, otherwise prefix the configured folder. */
const resolve = (value: string, dir: string) =>
  value.includes('://') ? value : `${dir}${value}`;

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

function PublicationEntry({
  entry,
  maxAuthorLimit,
  showThumbnails = true,
  authorLastName = '',
  previewDir = '/assets/img/publication_preview/',
  pdfDir = '/assets/pdf/',
  labels = {},
  detailBase,
  badges,
}: Omit<Props, 'entries' | 'sections'> & { entry: BibEntry }) {
  const [abstractOpen, setAbstractOpen] = useState(false);
  const [bibtexOpen, setBibtexOpen] = useState(false);

  const f = entry.fields;
  const abbr = f.abbr ?? '';
  const preview = f.preview ?? '';
  const title = getTitle(entry);
  const venue = getVenue(entry);
  const year = getYear(entry);
  const doi = f.doi ?? '';
  const arxiv = f.arxiv ?? '';
  // `award = {JFM Editor's Pick}` → award badge after the title
  const award = f.award_name ?? (f.award && f.award !== 'true' ? f.award : f.award ? 'Award' : '');
  const detailHref = `${detailBase}/publications/${entry.key}/`;

  // Authors: italicise your own name, collapse long lists
  const authors = getAuthors(entry).split(', ').filter(Boolean);
  const owner = normalize(authorLastName);
  const visible = maxAuthorLimit ? authors.slice(0, maxAuthorLimit) : authors;
  const hiddenCount = authors.length - visible.length;

  // Altmetric: an explicit ID overrides the DOI/arXiv lookup when the value is not "true"
  const altmetricId = f.altmetric && f.altmetric !== 'true' ? f.altmetric : undefined;
  const showAltmetric = !!(badges?.altmetric && f.altmetric && (altmetricId || doi || arxiv));
  const showDimensions = !!(badges?.dimensions && f.dimensions && doi);

  // External link buttons, shown in this order when the field is present
  const links: Array<[string, string]> = [
    ['DOI', doi && `https://doi.org/${doi}`],
    ['arXiv', arxiv && `https://arxiv.org/abs/${arxiv}`],
    ['HAL', f.hal && `https://hal.science/${f.hal}`],
    ['HTML', f.html ?? ''],
    ['PDF', f.pdf ? resolve(f.pdf, pdfDir) : ''],
    [labels.supp ?? 'Supp', f.supp ? resolve(f.supp, pdfDir) : ''],
    ['Slides', f.slides ? resolve(f.slides, pdfDir) : ''],
    ['Poster', f.poster ? resolve(f.poster, pdfDir) : ''],
    ['Video', f.video ?? ''],
    ['Code', f.code ?? ''],
    ['Blog', f.blog ?? ''],
    ['Website', f.website ?? ''],
  ].filter((l): l is [string, string] => !!l[1]);

  const withThumb = showThumbnails && (abbr || preview);

  return (
    <li>
      <div className="row">
        {withThumb && (
          <div className="col col-sm-2 abbr">
            {abbr && <abbr className="badge w-100 rounded">{abbr}</abbr>}
            {preview && (
              <img
                className="preview z-depth-1 rounded"
                src={resolve(preview, previewDir)}
                alt=""
                loading="lazy"
              />
            )}
          </div>
        )}

        <div id={entry.key} className={withThumb ? 'col-sm-8' : 'col-sm-10'}>
          <div className="title">
            <a href={detailHref}>{title}</a>
            {award && <span className="award-badge">{award}</span>}
          </div>

          {authors.length > 0 && (
            <div className="author">
              {visible.map((name, i) => {
                const isSelf = owner !== '' && normalize(name.split(' ').pop() ?? '') === owner;
                const isLast = i === visible.length - 1 && hiddenCount === 0;
                return (
                  <span key={i}>
                    {isSelf ? <em>{name}</em> : name}
                    {!isLast && ', '}
                  </span>
                );
              })}
              {hiddenCount > 0 && (
                <span>
                  {' '}
                  and {hiddenCount} more author{hiddenCount > 1 ? 's' : ''}
                </span>
              )}
            </div>
          )}

          {(venue || year > 0) && (
            <div className="periodical">
              {venue && <em>{venue}</em>}
              {venue && year > 0 ? ', ' : ''}
              {year > 0 ? year : ''}
            </div>
          )}

          <div className="links">
            {f.abstract && (
              <button
                className="abstract btn btn-sm z-depth-0"
                onClick={() => setAbstractOpen(!abstractOpen)}
                style={{ cursor: 'pointer', background: 'none' }}
              >
                {labels.abstract ?? 'Abs'}
              </button>
            )}
            {getBoolField(entry, 'bibtex_show') && (
              <button
                className="bibtex btn btn-sm z-depth-0"
                onClick={() => setBibtexOpen(!bibtexOpen)}
                style={{ cursor: 'pointer', background: 'none' }}
              >
                {labels.bibtex ?? 'Bib'}
              </button>
            )}
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm z-depth-0"
              >
                {label}
              </a>
            ))}
          </div>

          {(showAltmetric || showDimensions) && (
            <BadgeSet
              doi={doi || undefined}
              arxiv={arxiv || undefined}
              altmetricId={altmetricId}
              showAltmetric={showAltmetric}
              showDimensions={showDimensions}
            />
          )}

          {f.abstract && (
            <div className={`abstract hidden${abstractOpen ? 'open' : ''}`}>
              <p>{f.abstract}</p>
            </div>
          )}

          {getBoolField(entry, 'bibtex_show') && (
            <div className={`bibtex hidden${bibtexOpen ? 'open' : ''}`}>
              <pre>{getCleanBibtex(entry)}</pre>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export function BibSearch({ entries, sections = [], labels = {}, ...rest }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return entries;
    return entries.filter((entry) => {
      const haystack = [getTitle(entry), getAuthors(entry), getVenue(entry), String(getYear(entry))]
        .join(' ')
        .toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [entries, query]);

  // Group into headed lists: by section when configured, otherwise by year.
  const groups = useMemo(() => {
    if (sections.length > 0) {
      return sections
        .map((s) => ({
          heading: s.label,
          items: filtered.filter((e) => e.fields.section === s.key).sort(byDateDesc),
        }))
        .filter((g) => g.items.length > 0);
    }
    const years = [...new Set(filtered.map(getYear))].sort((a, b) => b - a);
    return years.map((y) => ({
      heading: String(y),
      items: filtered.filter((e) => getYear(e) === y),
    }));
  }, [filtered, sections]);

  return (
    <div className="publications">
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder ?? 'Search publications…'}
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            fontSize: '0.9375rem',
            border: '1px solid var(--global-divider-color)',
            borderRadius: '6px',
            color: 'var(--global-text-color)',
            backgroundColor: 'transparent',
            outline: 'none',
          }}
          aria-label="Search publications"
        />
        <p
          style={{
            marginTop: '0.375rem',
            fontSize: '0.8125rem',
            color: 'var(--global-text-color-light)',
          }}
        >
          Showing {filtered.length} of {entries.length} publication{entries.length !== 1 ? 's' : ''}
        </p>
      </div>

      {groups.length === 0 ? (
        <p style={{ color: 'var(--global-text-color-light)' }}>
          {labels.noResults ?? 'No publications match your search.'}
        </p>
      ) : (
        groups.map((g) => (
          <div key={g.heading}>
            <h2 className={sections.length > 0 ? 'pub-group' : 'year'}>{g.heading}</h2>
            <ol className="bibliography">
              {g.items.map((entry) => (
                <PublicationEntry key={entry.key} entry={entry} labels={labels} {...rest} />
              ))}
            </ol>
          </div>
        ))
      )}
    </div>
  );
}

export default BibSearch;
