import { useEffect } from 'react';
import { SITE_INFO } from '../config/site';

/**
 * Updates document title and meta/Open Graph descriptions per route.
 */
export default function usePageMetadata({ title, description }) {
  useEffect(() => {
    const resolvedTitle = title
      ? `${title} | ${SITE_INFO.name}`
      : `${SITE_INFO.name} | ${SITE_INFO.tagline}`;

    document.title = resolvedTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', description);
      }
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', resolvedTitle);
    }
  }, [title, description]);
}
