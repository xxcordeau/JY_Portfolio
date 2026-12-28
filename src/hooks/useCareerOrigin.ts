'use client';

import { useEffect, useState } from 'react';

/* 기술경력 페이지에서 넘어온 글과 프로젝트는 "← 기술경력"으로, 보던 자리로 돌아가게 한다.
   기술경력의 링크가 주소에 ?from=career&at=<프로젝트 id> 를 붙여 보낸다. */
export function useCareerOrigin(): string | null {
  const [href, setHref] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get('from') !== 'career') return;
    const at = q.get('at');
    setHref(at && /^[a-z0-9-]+$/.test(at) ? `/career/#${at}` : '/career/');
  }, []);

  return href;
}
