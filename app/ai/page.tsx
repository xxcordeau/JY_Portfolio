import type { Metadata } from 'next';
import AiWork from '../../src/components/ai/AiWork';

export const metadata: Metadata = {
  title: 'AI 활용 | 허정연 포트폴리오',
  description: '프론트엔드 개발자 허정연이 AI에게 일을 맡기는 방법과 맡긴 결과를 확인하는 방법을 정리했습니다.',
  openGraph: {
    title: 'AI 활용 | 허정연 포트폴리오',
    description: 'AI에게 일을 맡기는 방법과 맡긴 결과를 확인하는 방법을 정리했습니다.',
    url: '/ai/',
  },
};

export default function Page() {
  return <AiWork />;
}
