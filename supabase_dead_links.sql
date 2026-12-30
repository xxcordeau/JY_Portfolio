-- Boothly와 숫자야구는 사이트가 내려가 있어 웹사이트 버튼을 뺀다.
-- GitHub 버튼은 그대로 둔다. 사이트를 다시 열면 관리자 화면에서 주소를 넣으면 된다.

UPDATE projects SET link_website = NULL WHERE id = 'boothly';
UPDATE projects SET link_website = NULL WHERE id = 'number-baseball';

-- 확인: 두 줄 모두 link_website가 비어 있고 link_github는 남아 있으면 된다
SELECT id, link_website, link_github FROM projects
WHERE id IN ('boothly', 'number-baseball') ORDER BY id;
