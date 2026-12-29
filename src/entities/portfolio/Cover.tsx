import Image from 'next/image';
import { cn } from '@/shared';
const COVERS: Record<string, [number, number, string, string]> = {
  'dabut-draft': [1500, 608, '다붓의 원고 작성 화면 예시', 'mid'],
  exposure: [1280, 800, '노출지기 소개 화면 예시', ''],
  'kiosk-card': [1080, 810, '작업대 위 카드 배출기와 포토카드', 'photo mid'],
  'sarado-talk': [1500, 1087, '사라도령이 답하는 화면', 'mid'],
  'house-map': [1280, 800, '하우스 헌터 지도 화면 예시', ''],
  lastly: [1128, 780, '라스트리 매장 목록과 상품 선택, 결제 화면 예시', ''],
};
export const Cover = ({ cover }: { cover: string }) => {
  const [width, height, alt, style] = COVERS[cover];
  return (
    <div className={cn('shot', style)}>
      <Image src={'/img/' + cover + '.webp'} width={width} height={height} alt={alt} loading="lazy" />
    </div>
  );
};
