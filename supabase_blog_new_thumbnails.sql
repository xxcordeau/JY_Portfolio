-- 새 블로그 글 두 개에 임시 썸네일을 넣는다.
-- 그림 파일은 사이트에 같이 올라간다(public/images/blog). 배포가 끝난 뒤에 실행한다.
-- 나중에 관리자 화면에서 새 그림을 올리면 그 주소로 바뀐다.
-- 이미 썸네일이 있는 글은 건드리지 않는다.

UPDATE blog_posts
SET thumbnail_url = '/images/blog/mock-api-before-server.png'
WHERE id = 'mock-api-before-server' AND COALESCE(thumbnail_url, '') = '';

UPDATE blog_posts
SET thumbnail_url = '/images/blog/snapclub-missing-video.png'
WHERE id = 'snapclub-missing-video' AND COALESCE(thumbnail_url, '') = '';

-- 확인: 두 줄 모두 주소가 보이면 된다
SELECT id, thumbnail_url FROM blog_posts
WHERE id IN ('mock-api-before-server', 'snapclub-missing-video') ORDER BY id;
