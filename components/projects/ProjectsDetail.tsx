/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { PortableText } from 'next-sanity';
import DetailNotFound from '@/components/common/DetailNotFound';
import { getProjectDetailData } from '@/feature/projects/getProjectDetailData';
import { formatYearMonth } from '@/lib/date';
import { useDetailData } from '@/lib/useDetailData';
import { urlFor } from '@/sanity/lib/image';

/** 숫자만 입력된 면적에는 ㎡를 붙임 */
const formatArea = (value?: string | number) => {
  if (value === undefined || value === null || value === '') return '-';
  const text =
    typeof value === 'number' ? value.toLocaleString('ko-KR') : String(value);
  return text.includes('㎡') || text.includes('m') ? text : `${text}㎡`;
};

/*
  시안 기준: 모바일 384px · 데스크탑 1920px (그 사이는 창 너비에 따라 연속적으로 변함)
  데스크탑 위 여백: 헤더(96px)는 main이 이미 비워 두므로 그 아래로는 84px(4.375vw)만
  모바일: 위치 → 제목 → 정보 → 본문 → 사진(화면 꽉 차게, 원본 비율)
  데스크탑: 왼쪽 사진 세로 나열(1016px) | 오른쪽 정보·본문(514px), 좌우 여백 134px · 157px
*/
const ARTICLE_CLASS =
  'grid w-full grid-cols-1 px-8 pt-[clamp(27px,15.17vw_-_31.25px,260px)] pb-[clamp(14px,8.33vw_-_18px,142px)] lg:pt-[4.375vw] lg:grid-cols-[minmax(0,1016.5fr)_minmax(0,514fr)] lg:items-start lg:gap-x-[5.13vw] lg:pr-[8.2vw] lg:pl-[7vw]';

const INFO_CLASS = 'min-w-0 lg:col-start-2 lg:row-start-1';

const IMAGES_CLASS =
  '-mx-8 mt-12 flex flex-col gap-[clamp(10px,7.75px_+_0.586vw,19px)] lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-0';

const ProjectDetail = () => {
  const { data: project, loading } = useDetailData(getProjectDetailData);

  if (loading) return <ProjectDetailSkeleton />;
  if (!project)
    return <DetailNotFound message="해당 프로젝트를 찾을 수 없습니다." />;

  const specItems = [
    { label: '준공일', value: formatYearMonth(project.completionDate) || '-' },
    { label: '위치', value: project.location || '-' },
    { label: '규모', value: project.scale || '-' },
    { label: '대지면적', value: formatArea(project.siteArea) },
    { label: '건축면적', value: formatArea(project.buildingArea) },
    { label: '연면적', value: formatArea(project.totalFloorArea) },
  ];

  // 대표 이미지 + 갤러리를 한 목록으로
  const images = [project.thumbnail, ...(project.gallery ?? [])].filter(
    Boolean,
  );

  return (
    <article className={ARTICLE_CLASS}>
      <div className={INFO_CLASS}>
        {/* 위치: 12px → 18px, 아래 회색 선 */}
        <nav
          aria-label="현재 위치"
          className="border-b border-gray-200 pb-[clamp(6px,5px_+_0.26vw,10px)]"
        >
          <ol className="flex flex-wrap gap-x-[clamp(16px,14px_+_0.52vw,24px)] text-[clamp(12px,10.5px_+_0.39vw,18px)] leading-normal text-zinc-400">
            <li>
              <Link href="/projects" className="hover:text-zinc-600">
                프로젝트
              </Link>
            </li>
            {project.region && <li>{project.region}</li>}
            <li aria-current="page" className="lg:text-neutral-500">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* 제목: 16px → 36px */}
        <h1 className="text-title mt-[clamp(29px,24px_+_1.302vw,49px)] font-semibold text-zinc-800 lg:font-medium lg:text-zinc-600">
          {project.title}
        </h1>

        {/* 정보: 9px → 18px */}
        <dl className="mt-[clamp(38px,33.5px_+_1.172vw,56px)] flex flex-col gap-[clamp(12px,11px_+_0.26vw,16px)] text-[clamp(9px,6.75px_+_0.586vw,18px)]">
          {specItems.map(({ label, value }) => (
            <div key={label} className="flex">
              <dt className="w-[4.5em] shrink-0 text-neutral-400">{label}</dt>
              <dd className="min-w-0 text-neutral-500">{value}</dd>
            </div>
          ))}
        </dl>

        {/* 본문: 10px → 20px, 문단 사이는 한 줄 */}
        {project.body && project.body.length > 0 && (
          <div className="mt-[clamp(49px,27.75px_+_5.534vw,134px)] flex flex-col gap-[clamp(16px,13px_+_0.781vw,28px)] text-[clamp(10px,7.5px_+_0.651vw,20px)] leading-[clamp(16px,13px_+_0.781vw,28px)] break-keep text-zinc-600 [&_h3]:font-semibold [&_h3]:text-zinc-800">
            <PortableText value={project.body} />
          </div>
        )}
      </div>

      {/* 사진: 원본 비율 그대로 (모바일은 화면 꽉 차게) */}
      {images.length > 0 && (
        <div className={IMAGES_CLASS}>
          {images.map((image, i) => (
            <img
              key={image._key ?? image.asset?._ref ?? i}
              src={urlFor(image).width(2000).auto('format').url()}
              alt={`${project.title} 사진 ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="h-auto w-full"
            />
          ))}
        </div>
      )}
    </article>
  );
};

/** 로딩 중 스켈레톤 (실제 레이아웃과 같은 배치) */
const ProjectDetailSkeleton = () => (
  <article aria-busy className={`${ARTICLE_CLASS} animate-pulse`}>
    <div className={INFO_CLASS}>
      <div className="h-[clamp(12px,1vw,20px)] w-2/5 bg-neutral-200" />
      <div className="mt-[clamp(29px,24px_+_1.302vw,49px)] h-[clamp(16px,2vw,36px)] w-1/2 bg-neutral-200" />
      <div className="mt-[clamp(38px,33.5px_+_1.172vw,56px)] flex flex-col gap-[clamp(12px,11px_+_0.26vw,16px)]">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[clamp(9px,0.95vw,18px)] w-3/5 bg-neutral-200"
          />
        ))}
      </div>
    </div>
    <div className={IMAGES_CLASS}>
      <div className="aspect-[390/233] w-full bg-neutral-200 lg:aspect-[1017/609]" />
    </div>
  </article>
);

export default ProjectDetail;
