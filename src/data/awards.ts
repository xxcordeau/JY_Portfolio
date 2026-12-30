/* 수상. 회사 공지와 본인 확인으로 받은 것만 적는다. 시상금 같은 세부 내용은 적지 않는다.
   이력서(/resume)와 기술경력(/career)이 같이 읽는다. 최근 것이 위. */

type Text = { ko: string; en: string };

export interface Award {
  when: string; // "2026.12" 꼴
  title: Text;
  by: Text;
}

export const AWARDS: Award[] = [
  {
    when: '2026.12',
    title: { ko: '미래인재상', en: 'Future Talent Award' },
    by: { ko: '동훈아이텍', en: 'Donghun I-Tech' },
  },
  {
    when: '2026.07',
    title: { ko: '기술부문 우수성과자 (단독 수상)', en: 'Top Performer, Technology Division (sole recipient)' },
    by: { ko: '동훈아이텍', en: 'Donghun I-Tech' },
  },
];
