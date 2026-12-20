'use client';

import DetailNotFound from '@/components/common/DetailNotFound';
import { getOpenhouseDetailData } from '@/feature/programs/getOpenhouseDetailData';
import { useDetailData } from '@/lib/useDetailData';
import { Poster, POSTER_BOX, SECTION_CLASS } from './DetailShared';

const OpenhouseDetail = () => {
  const { data: post, loading } = useDetailData(getOpenhouseDetailData);

  if (loading) return <OpenhouseDetailSkeleton />;
  if (!post)
    return <DetailNotFound message="해당 게시물을 찾을 수 없습니다." />;

  return (
    <article className={SECTION_CLASS}>
      {/* 머리말: 모바일 [제목 / 부제 / 날짜] 가운데 · 데스크탑 왼쪽 [제목 / 부제] + 오른쪽 날짜 */}
      <header className="mx-auto flex max-w-64 flex-col items-center text-center lg:max-w-none lg:flex-row lg:items-start lg:justify-between lg:gap-[clamp(16px,2vw,40px)] lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <h1 className="leading-1.4 text-title mb-[clamp(14px,12.75px_+_0.326vw,19px)] font-semibold whitespace-pre-line text-neutral-600 lg:leading-none lg:text-neutral-800">
            {post.title}
          </h1>
          {post.subtitle && (
            <p className="leading-2.8 lg:leading-1.2 text-caption text-neutral-500 lg:text-zinc-800">
              {post.subtitle}
            </p>
          )}
        </div>
        <p className="leading-2.8 lg:leading-1.2 text-caption shrink-0 text-neutral-500 lg:text-zinc-500">
          {post.dateRange}
        </p>
      </header>

      {post.thumbnail && <Poster image={post.thumbnail} title={post.title} />}
    </article>
  );
};

/** 로딩 중 스켈레톤 (실제 레이아웃과 같은 크기·간격) */
const OpenhouseDetailSkeleton = () => (
  <article aria-busy className={`${SECTION_CLASS} animate-pulse`}>
    {/* 머리말 */}
    <div className="mx-auto flex max-w-64 flex-col items-center gap-[clamp(14px,12.75px_+_0.326vw,19px)] lg:max-w-none lg:flex-row lg:items-start lg:justify-between">
      <div className="flex flex-col items-center gap-[clamp(14px,12.75px_+_0.326vw,19px)] lg:items-start">
        <div className="h-[clamp(22px,11px_+_1.3vw,36px)] w-[clamp(180px,30vw,581px)] bg-neutral-200" />
        <div className="h-[clamp(12px,8px_+_0.52vw,18px)] w-[clamp(80px,7vw,128px)] bg-neutral-200" />
      </div>
      <div className="h-[clamp(12px,8px_+_0.52vw,18px)] w-[clamp(60px,5vw,96px)] bg-neutral-200" />
    </div>

    {/* 포스터 */}
    <div className={`${POSTER_BOX} bg-neutral-200`} />
  </article>
);

export default OpenhouseDetail;
