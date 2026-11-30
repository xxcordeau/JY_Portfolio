import type { Metadata } from 'next';
import Resume from '../../src/components/resume/Resume';

export const metadata: Metadata = {
  title: '허정연 - 이력서 (프론트엔드 개발자)',
  description: '프론트엔드 개발자 허정연의 이력서. 경력, 개인 프로젝트, 기술, 학력을 정리했고 PDF로 저장할 수 있습니다.',
  openGraph: {
    title: '허정연 - 이력서',
    description: '프론트엔드 개발자 허정연의 이력서',
    url: '/resume/',
  },
};

export default function Page() {
  return <Resume />;
}
