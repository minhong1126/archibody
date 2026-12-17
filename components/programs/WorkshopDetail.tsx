'use client';

import DetailNotFound from '@/components/common/DetailNotFound';
import { getWorkshopDetailData } from '@/feature/programs/getWorkshopDetailData';
import { formatDot } from '@/lib/date';
import { useDetailData } from '@/lib/useDetailData';
import { Poster, POSTER_BOX, SECTION_CLASS } from './DetailShared';

const WorkshopDetail = () => {
  const { data: post, loading } = useDetailData(getWorkshopDetailData);

  if (loading) return <WorkshopDetailSkeleton />;
  if (!post)
    return <DetailNotFound message="해당 게시물을 찾을 수 없습니다." />;

  return (
    <article className={SECTION_CLASS}>
      <header className="mx-auto flex max-w-64 flex-col items-center text-center lg:max-w-none lg:flex-row lg:items-start lg:justify-between lg:gap-[clamp(16px,2vw,40px)] lg:text-left">
        {/* 제목 + 부제: 세로 */}
        <div className="flex flex-col items-center lg:items-start">
          <h1 className="text-title mb-2.5 leading-normal font-semibold whitespace-pre-line text-zinc-800 lg:mb-[clamp(8px,0.8vw,16px)] lg:leading-none lg:text-neutral-800">
            {post.title}
          </h1>
          {post.subtitle && (
            <p className="leading-2.8 lg:leading-1.2 text-caption text-neutral-500 lg:text-zinc-800">
              {post.subtitle}
            </p>
          )}
        </div>

        {/* 날짜: 모바일은 부제 아래, 데스크탑은 오른쪽 끝 */}
        <p className="leading-2.8 lg:leading-1.2 text-caption shrink-0 text-neutral-500 lg:text-zinc-500">
          {formatDot(post.date)}
        </p>
      </header>

      {post.thumbnail && <Poster image={post.thumbnail} title={post.title} />}
    </article>
  );
};

/** 로딩 중 스켈레톤 (실제 레이아웃과 같은 크기·간격) */
const WorkshopDetailSkeleton = () => (
  <article aria-busy className={`${SECTION_CLASS} animate-pulse`}>
    {/* 머리말 */}
    <div className="mx-auto flex max-w-64 flex-col items-center gap-2.5 lg:max-w-none lg:flex-row lg:items-start lg:justify-between">
      <div className="h-[clamp(24px,11px_+_1.3vw,36px)] w-[clamp(160px,22vw,384px)] bg-neutral-200" />
      <div className="h-[clamp(12px,8px_+_0.52vw,18px)] w-[clamp(120px,15vw,288px)] bg-neutral-200" />
      <div className="hidden h-[clamp(12px,8px_+_0.52vw,18px)] w-[clamp(60px,5vw,96px)] bg-neutral-200 lg:block" />
    </div>

    {/* 포스터 */}
    <div className={`${POSTER_BOX} bg-neutral-200`} />
  </article>
);

export default WorkshopDetail;
