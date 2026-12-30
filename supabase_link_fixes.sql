-- 죽은 링크와 깨진 링크를 정리한다. 다시 실행해도 결과는 같다.

-- 1. 윈앤티켓: 데모 배포가 사라져 404가 난다. 데모 버튼을 빼고 쇼핑몰(웹사이트 버튼)만 남긴다.
UPDATE projects SET
  link_demo = NULL,
  full_description_ko = replace(full_description_ko,
    $q$* 실제 운영 중인 서비스라 관리자 화면은 데모 링크로 대신합니다. 쇼핑몰은 웹사이트 버튼에서 볼 수 있습니다.$q$,
    $q$* 실제 운영 중인 서비스입니다. 쇼핑몰은 웹사이트 버튼에서 볼 수 있습니다.$q$),
  full_description_en = replace(full_description_en,
    $q$* The service is live, so the admin is shown through a demo link. The shop is available from the website button.$q$,
    $q$* The service is live. The shop is available from the website button.$q$)
WHERE id = 'winnticket';

-- 2. 통인익스프레스: 데모 주소에 https:// 가 빠져 버튼이 엉뚱한 곳으로 간다.
UPDATE projects SET link_demo = 'https://tongin-demo.site'
WHERE id = 'tongin-express' AND link_demo = 'tongin-demo.site';

-- 확인: 모두 true 여야 한다
SELECT
  (SELECT link_demo IS NULL AND link_website = 'https://www.winnticket.co.kr/' FROM projects WHERE id = 'winnticket') AS winn_links_ok,
  (SELECT full_description_ko !~ '데모 링크' AND full_description_en !~ 'demo link' FROM projects WHERE id = 'winnticket') AS winn_text_ok,
  (SELECT link_demo = 'https://tongin-demo.site' FROM projects WHERE id = 'tongin-express') AS tongin_demo_ok;
