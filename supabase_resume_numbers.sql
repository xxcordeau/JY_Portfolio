-- 이력서와 소개 화면의 경력 문구를 고친다.
-- 1) Keyrke: 화면 수를 넣는다 (저장소의 화면 파일을 세어 확인, 80개 이상)
-- 2) SnapClub: 부스 수와 하루 촬영 수를 넣는다 (운영 기록에서 확인)
-- 3) 외주 세 건: "야간/주말" 문구를 뺀다

-- 1) Keyrke
UPDATE experiences
SET achievements_ko = array_replace(achievements_ko,
      '테이블, 폼, 트리 같은 공통 컴포넌트 62종을 먼저 만들어 이후 화면 개발에 재사용',
      '테이블, 폼, 트리 같은 공통 컴포넌트 62종을 먼저 만들어 80개가 넘는 화면에 재사용'),
    achievements_en = array_replace(achievements_en,
      'Built 62 shared components (tables, forms, trees) up front and reused them across every later page',
      'Built 62 shared components (tables, forms, trees) up front and reused them across 80+ screens')
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- 2) SnapClub
UPDATE experiences
SET achievements_ko = array_replace(achievements_ko,
      '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영',
      '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영. 부스 17대에서 하루 500건 넘는 촬영을 처리'),
    achievements_en = array_replace(achievements_en,
      'Three stores open so far, plus more than three pop-ups',
      'Three stores open so far, plus more than three pop-ups. 17 booths handle 500+ sessions a day')
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

-- 3) 외주 세 건의 직무와 설명에서 "야간/주말" 빼기
UPDATE experiences
SET position_ko = replace(position_ko, ' (프리랜서 · 야간/주말)', ' (프리랜서)'),
    position_en = replace(position_en, ' (Freelance · nights & weekends)', ' (Freelance)'),
    description_ko = replace(description_ko, ' 동훈아이텍 재직과 병행해 야간·주말 시간에 진행했습니다.', ''),
    description_en = replace(description_en, ' Worked nights and weekends alongside my full-time role at Donghun I-Tech.', '')
WHERE id IN (
  '6226515c-e940-4c96-bee7-00bffdaf07ad',
  '40d7a473-6383-4cfe-8ad3-c335b53c4c09',
  '2bd947d2-f8af-4ff8-8303-601e5a39e211'
);

-- 확인: 세 칸 모두 true 이면 된다
SELECT
  (SELECT achievements_ko[3] LIKE '%80개가 넘는 화면%' FROM experiences WHERE id = '04547563-b910-45e8-ace4-614f761f45fa') AS keyrke_ok,
  (SELECT achievements_ko[2] LIKE '%부스 17대%' FROM experiences WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad') AS snapclub_ok,
  (SELECT count(*) = 0 FROM experiences
     WHERE position_ko LIKE '%야간%' OR position_en ILIKE '%nights%'
        OR description_ko LIKE '%야간%' OR description_en ILIKE '%nights%') AS night_removed;
