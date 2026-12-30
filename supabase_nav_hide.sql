-- 상단 메뉴에서 오픈소스와 PT 자료를 숨긴다. 페이지는 그대로 있고 검색으로 갈 수 있다.
-- 되돌리려면 관리자 화면의 설정에서 다시 켜면 된다.
UPDATE site_settings SET value = 'false', updated_at = now()
WHERE key IN ('nav_opensource', 'nav_presentations');

-- 확인: 두 줄 모두 value 가 false 여야 한다
SELECT key, value FROM site_settings WHERE key IN ('nav_opensource', 'nav_presentations') ORDER BY key;
