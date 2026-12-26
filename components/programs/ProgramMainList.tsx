'use client';

import { Fragment, useEffect, useState } from 'react';
import { PortableText, type PortableTextComponents } from 'next-sanity';
import {
  getProgramList,
  type Program,
} from '@/feature/programs/getProgramList';

const ROWS = [
  { label: '대상', key: 'target' },
  { label: '방식', key: 'method' },
  { label: '기간', key: 'period' },
  { label: '신청', key: 'application' },
] as const;

/** 강조(굵게)로 입력한 글자는 진한 색으로 */
const valueComponents: PortableTextComponents = {
  block: { normal: ({ children }) => <p>{children}</p> },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-neutral-700">{children}</strong>
    ),
  },
};

/*
  모바일 시안(384px): 카드 세로 나열, 카드 안 왼쪽 여백 35px, [번호·라벨 28px] + 17px + [제목·내용]
  데스크탑 시안(1920px): 카드 3열(525px, 사이 38px), 좌우 여백 134px
    카드 안 크기는 기준 글자(1920px에서 20px)의 em으로 → 1024~1920px에서 같은 모양으로 줄어듦
    제목 36px(1.8em) · 부제 30px(1.5em) · 라벨 48×28px · 내용 18px
*/
const CARD_CLASS =
  'relative px-[35px] pt-8 pb-[34px] break-keep lg:min-h-[31.95em] lg:py-[2.8em] lg:pr-[2em] lg:pl-[2.2em] lg:text-[clamp(11px,1.0417vw,24px)]';

/** 불러오는 동안 카드 3장 자리를 회색 줄로 채움 */
const ProgramSkeleton = () =>
  Array.from({ length: 3 }).map((_, i) => (
    <li
      key={i}
      aria-hidden
      className={`${CARD_CLASS} animate-pulse bg-neutral-100`}
    >
      <div className="h-7 w-2/3 rounded bg-neutral-200 lg:h-[1.8em]" />
      <div className="mt-2 h-5 w-1/2 rounded bg-neutral-200 lg:h-[1.5em]" />
      <div className="mt-[22px] flex flex-col gap-2.5 lg:mt-[3em] lg:gap-[0.8em]">
        {Array.from({ length: 4 }).map((_, j) => (
          <div key={j} className="h-4 rounded bg-neutral-200 lg:h-[1.4em]" />
        ))}
      </div>
    </li>
  ));

const ProgramMainList = () => {
  const [programs, setPrograms] = useState<Program[] | null>(null);

  useEffect(() => {
    let ignore = false;
    getProgramList()
      .then((data) => !ignore && setPrograms(data ?? []))
      // 렌더 중에 다시 던져서 Next.js 에러 페이지로 보냄
      .catch((error) =>
        setPrograms(() => {
          throw error;
        }),
      );
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="w-full px-6 lg:px-[7vw] lg:pb-[5.4vw]">
      {/* 데스크탑 시안: 제목 36px · 설명 24px (text-title · text-body-lg가 모바일까지 비율대로 줄어듦) */}
      <header className="mt-[4.375vw] hidden flex-col items-center gap-[clamp(4px,0.6vw,12px)] text-center font-medium break-keep lg:flex">
        <h2 className="text-title leading-[1.62] text-neutral-700">
          예비 건축주를 위한 몸건축 프로그램
        </h2>
        <p className="text-body-lg leading-[1.67] text-neutral-500">
          프로그램에 대한 자세한 내용은 블로그에서 확인하실 수 있습니다.
        </p>
      </header>

      <ul
        aria-busy={!programs}
        className="mt-10 flex flex-col gap-[31px] lg:mt-[5.83vw] lg:grid lg:grid-cols-3 lg:gap-[2vw]"
      >
        {!programs && <ProgramSkeleton />}
        {programs?.map((program, i) => (
          <li key={program._id} className={CARD_CLASS}>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-stone-300/20 to-white/20 opacity-50 lg:opacity-100"
            />

            {/* 데스크탑: 부제가 없어도 내용 줄이 다른 카드와 같은 높이에서 시작 */}
            <div className="relative grid grid-cols-[28px_1fr] items-start gap-x-[17px] lg:min-h-[4.85em] lg:grid-cols-[2.4em_1fr] lg:gap-x-[0.8em]">
              <span className="text-center text-xl leading-7 font-medium text-zinc-700 lg:text-left lg:text-[1.8em] lg:leading-[1.58] lg:text-neutral-700">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl leading-7 font-medium text-zinc-700 lg:text-[1.8em] lg:leading-[1.58] lg:text-neutral-700">
                {program.title}
                {program.subtitle && (
                  <span className="block text-base leading-5 text-neutral-600 lg:text-[0.833em] lg:leading-[1.33]">
                    {program.subtitle}
                  </span>
                )}
              </h3>
            </div>

            <dl className="relative mt-[22px] grid grid-cols-[28px_1fr] items-start gap-x-[17px] gap-y-2.5 lg:mt-[2.4em] lg:grid-cols-[2.4em_1fr] lg:gap-x-[0.8em] lg:gap-y-[0.6em]">
              {ROWS.map(({ label, key }) =>
                program[key]?.length ? (
                  <Fragment key={key}>
                    <dt className="mt-px flex h-3.5 items-center justify-center rounded-[5px] bg-stone-300/60 text-[8px] font-semibold text-zinc-600 lg:mt-[0.125em] lg:h-[1.75em] lg:bg-stone-300 lg:text-[0.8em]">
                      {label}
                    </dt>
                    <dd className="text-[10px] leading-4 font-medium text-stone-500 lg:text-[0.9em] lg:leading-[1.78]">
                      <PortableText
                        value={program[key]}
                        components={valueComponents}
                      />
                    </dd>
                  </Fragment>
                ) : null,
              )}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProgramMainList;
