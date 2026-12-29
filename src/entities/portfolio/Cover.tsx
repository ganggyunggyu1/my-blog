import Image from 'next/image';
import { cn } from '@/shared';
const COVERS: Record<string, [number, number, string, string]> = {
  'dabut-app': [1440, 900, '다붓에서 키워드로 만든 원고를 보는 화면', ''],
  'viro-flow': [1440, 900, '바이로 첫 화면. 글 하나에 댓글과 답글이 시간차로 달려요.', ''],
  exposure: [1280, 800, '노출지기 소개 화면', ''],
  ply: [1440, 900, 'Ply 소개 화면. 웹에서 할 일, Ply에 말하세요.', ''],
  canvas: [1600, 900, '작업 화면. 여러 에이전트의 작업 칸이 한 화면에 모여 있어요.', ''],
  nextcut: [1440, 640, '〈내 장례식에 다녀왔습니다〉 4화의 네 장면', ''],
  'phoneboard-wall': [1600, 716, '폰 19대의 화면이 창 하나에 두 줄로 놓인 폰보드 화면', ''],
  'kiosk-card': [1080, 810, '작업대 위 카드 배출기와 포토카드', 'photo mid'],
  'sarado-talk': [1500, 1087, '사라도령이 답하는 화면', 'mid'],
  'house-map': [1280, 800, '하우스 헌터 지도 화면', ''],
  lastly: [1128, 780, '라스트리 매장 목록과 상품 선택, 결제 화면', ''],
};
export const Cover = ({ cover }: { cover: string }) => {
  const [width, height, alt, style] = COVERS[cover];
  return (
    <div className={cn('shot', style)}>
      <Image src={'/img/' + cover + '.webp'} width={width} height={height} alt={alt} loading="lazy" />
    </div>
  );
};
