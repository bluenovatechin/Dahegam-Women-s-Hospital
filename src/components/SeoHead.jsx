import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { findPage, notFoundPage, pageUrl } from '../seo.js';

function setTag(selector, create, attribute, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

/** Keeps title, description and canonical in step with in-app navigation and language. */
export function SeoHead() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const known = findPage(pathname);
  const page = known ?? notFoundPage;
  const title = t(page.title);
  const description = t(page.description);

  useEffect(() => {
    document.title = title;
    const meta = (name) => ({ tag: 'meta', attrs: { name } });
    setTag('meta[name="description"]', meta('description'), 'content', description);
    setTag('meta[name="robots"]', meta('robots'), 'content', known ? null : 'noindex');
    setTag(
      'link[rel="canonical"]',
      { tag: 'link', attrs: { rel: 'canonical' } },
      'href',
      known ? pageUrl(__SITE_URL__, known.path) : null
    );
  }, [title, description, known]);

  return null;
}
