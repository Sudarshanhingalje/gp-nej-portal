import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO_CONFIG } from '../../config/seo.config';

function upsertMetaTag(name, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function PageMeta({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const routeDesc = SEO_CONFIG.routeDescriptions?.[pathname];
    document.title = title || SEO_CONFIG.defaultTitle;
    upsertMetaTag('description', description || routeDesc || SEO_CONFIG.defaultDescription);
    upsertCanonical(`${SEO_CONFIG.baseUrl}${pathname === '/' ? '' : pathname}`);
  }, [title, description, pathname]);

  return null;
}
