import { useEffect, useState } from 'react';

interface Props {
  doi?: string;
  arxiv?: string;
  /** Explicit Altmetric ID — overrides DOI/arXiv lookup when provided. */
  altmetricId?: string;
  showAltmetric?: boolean;
  showDimensions?: boolean;
}

/**
 * Renders Altmetric and Dimensions badge placeholder elements.
 *
 * The external widget scripts (loaded on the publications page) scan for these
 * elements and populate them. After React hydration the scripts may need to
 * re-scan, so we trigger their reinit functions in a useEffect.
 */
export function BadgeSet({ doi, arxiv, altmetricId, showAltmetric, showDimensions }: Props) {
  // Render the badge placeholders only in the browser, after React has taken over,
  // so the widget scripts never change markup React is still checking.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !mounted) return;
    // The widget scripts add their own globals once loaded — cast to access them
    const w = window as unknown as Record<string, any>;
    const rescan = () => {
      if (showAltmetric && typeof w._altmetric_embed_init === 'function') w._altmetric_embed_init();
      // Dimensions' documented re-scan call
      if (showDimensions && typeof w.__dimensions_embed?.addBadges === 'function') w.__dimensions_embed.addBadges();
    };
    rescan();
    // If a script hasn't finished loading yet, re-scan once it has
    const pending = [...document.querySelectorAll<HTMLScriptElement>(
      'script[src*="badge.dimensions.ai"], script[src*="altmetric.com"]',
    )];
    pending.forEach((s) => s.addEventListener('load', rescan, { once: true }));
    // Safety net for slow networks: one more pass shortly after
    const t = window.setTimeout(rescan, 1500);
    return () => {
      window.clearTimeout(t);
      pending.forEach((s) => s.removeEventListener('load', rescan));
    };
  }, [mounted, doi, arxiv, altmetricId, showAltmetric, showDimensions]);

  const hasAltmetricSource = !!(altmetricId || doi || arxiv);
  if (!showAltmetric && !showDimensions) return null;
  if (!mounted) return null;

  return (
    <div
      className="badges"
      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}
    >
      {showAltmetric && hasAltmetricSource && (
        <>
          {altmetricId ? (
            <div
              className="altmetric-embed"
              data-badge-type="2"
              data-badge-popover="right"
              data-altmetric-id={altmetricId}
            />
          ) : doi ? (
            <div
              className="altmetric-embed"
              data-badge-type="2"
              data-badge-popover="right"
              data-doi={doi}
            />
          ) : (
            <div
              className="altmetric-embed"
              data-badge-type="2"
              data-badge-popover="right"
              data-arxiv-id={arxiv}
            />
          )}
        </>
      )}
      {showDimensions && doi && (
        <span
          className="__dimensions_badge_embed__"
          data-doi={doi}
          data-legend="hover-right"
          data-style="small_rectangle"
        />
      )}
    </div>
  );
}
