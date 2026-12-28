import type { Metadata } from 'next';
import Career from '../../src/components/career/Career';

export const metadata: Metadata = {
  title: '기술경력 | 허정연 포트폴리오',
  description: '프론트엔드 개발자 허정연이 실무에서 만난 문제와 원인, 해결 방법, 결과를 프로젝트별로 정리했습니다.',
  openGraph: {
    title: '기술경력 | 허정연 포트폴리오',
    description: '실무에서 만난 문제와 원인, 해결 방법, 결과를 프로젝트별로 정리했습니다.',
    url: '/career/',
  },
};

export default function Page() {
  return <Career />;
}
