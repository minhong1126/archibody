/* eslint-disable @next/next/no-img-element */
import { urlFor } from '@/sanity/lib/image';

/** 워크샵·오픈하우스 상세 공통 */

/** 공통 레이아웃: 좌우 여백 37px → 231px (1920px에서 내용 폭 1458px) */
export const SECTION_CLASS =
  'mx-auto w-full max-w-[1920px] px-[clamp(37px,12.63vw_-_11.5px,231px)] pb-[clamp(56px,7vw,137px)]';

/** 포스터 자리: 모바일 332px → 데스크탑 836px (스켈레톤과 공통) */
export const POSTER_BOX =
  'mx-auto mt-[clamp(40px,10px_+_7.75vw,159px)] aspect-square w-full max-w-209';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Poster = ({ image, title }: { image: any; title: string }) => (
  <div className={`${POSTER_BOX} shadow-card overflow-hidden`}>
    <img
      src={urlFor(image).width(1600).auto('format').url()}
      alt={image.alt ?? title}
      className="size-full object-cover"
    />
  </div>
);
