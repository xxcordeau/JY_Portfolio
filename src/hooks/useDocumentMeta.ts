'use client';

import { useEffect } from 'react';

interface MetaOptions {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

const BASE_TITLE = 'JY Portfolio — Frontend Developer';

/**
 * Tiny vanilla alternative to react-helmet-async.
 * Updates document.title + selected meta tags on mount.
 * 나갈 때 되돌리지 않는다. 다음 페이지의 제목은 Next가 먼저 넣는데, 여기서 되돌리면
 * 그 제목을 이전 페이지 제목으로 덮어쓴다.
 */
export function useDocumentMeta(opts: MetaOptions) {
  useEffect(() => {
    if (opts.title) {
      document.title = opts.title === BASE_TITLE ? BASE_TITLE : `${opts.title} · JY Portfolio`;
    }
    if (opts.description) setMeta('name', 'description', opts.description);
    if (opts.ogTitle ?? opts.title) setMeta('property', 'og:title', opts.ogTitle ?? opts.title!);
    if (opts.ogDescription ?? opts.description) {
      setMeta('property', 'og:description', opts.ogDescription ?? opts.description!);
    }
    if (opts.ogImage) setMeta('property', 'og:image', opts.ogImage);
  }, [opts.title, opts.description, opts.ogTitle, opts.ogDescription, opts.ogImage]);
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}
