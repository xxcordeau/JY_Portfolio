-- 웹 퍼블리셔 경력(통인익스프레스, 2022)의 업무를 네 줄에서 두 줄로 줄인다.
-- "Vue.js와 SCSS"는 첫 줄에 합치고, "사내 웹사이트 기능 개발과 유지보수"는 뺀다.

UPDATE experiences
SET achievements_ko = ARRAY[
      '홈앤무브 웹사이트 전면 개편: 화면 디자인부터 Vue.js, SCSS 마크업까지 혼자 담당',
      '디자인과 퍼블리싱을 한 사람이 맡아, 시안을 주고받으며 고치는 과정 없이 진행'
    ],
    achievements_en = ARRAY[
      'Redesigned the Home&Move website end to end, from visual design to Vue.js and SCSS markup',
      'Handled both design and markup, so there was no handoff and revision loop with a separate designer'
    ]
WHERE id = '3dc2e7b3-0942-4e59-b274-cfab00a945a8';

-- 확인: 두 칸 모두 2 이면 된다
SELECT array_length(achievements_ko, 1) AS ko_lines, array_length(achievements_en, 1) AS en_lines
FROM experiences WHERE id = '3dc2e7b3-0942-4e59-b274-cfab00a945a8';
