'use client';

import { Fragment, useEffect, useState } from 'react';
import { PortableText, type PortableTextComponents } from 'next-sanity';
import { getProgramList, type Program } from '@/feature/programs/getProgramList';

const ROWS = [
  { label: '대상', key: 'target' },
  { label: '방식', key: 'method' },
  { label: '기간', key: 'period' },
  { label: '신청', key: 'application' },
] as const;

/** 데스크탑 번호 동그라미 색 (순서대로 반복) */
const ACCENTS = ['from-red-600/5', 'from-violet-700/5', 'from-sky-500/5'];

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
  모바일 시안(384px): 카드 안 왼쪽 여백 35px, [번호·라벨 28px] + 17px + [제목·내용]
  데스크탑: 기존 배치 (왼쪽 번호 동그라미·제목 | 오른쪽 내용)
*/
const ProgramMainList = () => {
  const [programs, setPrograms] = useState<Program[]>([]);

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
    <section className="w-full px-6 lg:px-[10%]">
      {/* 데스크탑 시안: 제목 36px · 설명 24px (text-title · text-body-lg가 모바일까지 비율대로 줄어듦) */}
      <header className="mt-20 hidden flex-col items-center gap-[clamp(4px,0.6vw,12px)] text-center font-medium break-keep lg:flex">
        <h2 className="text-title leading-[1.62] text-neutral-700">
          예비 건축주를 위한 몸건축 프로그램
        </h2>
        <p className="text-body-lg leading-[1.67] text-neutral-500">
          프로그램에 대한 자세한 내용은 블로그에서 확인하실 수 있습니다.
        </p>
      </header>

      <ul className="mt-10 flex flex-col gap-[31px] lg:mt-20 lg:gap-17.5">
        {programs.map((program, i) => (
          <li
            key={program._id}
            className="relative px-[35px] pt-8 pb-[34px] break-keep lg:flex lg:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-stone-300/20 to-white/20 opacity-50 lg:shadow-soft lg:rounded-[40px]"
            />

            <div className="relative grid grid-cols-[28px_1fr] items-start gap-x-[17px] lg:flex lg:justify-end lg:gap-10">
              <span
                className={`text-center text-xl leading-7 font-medium text-zinc-700 lg:grid lg:size-16 lg:shrink-0 lg:place-items-center lg:rounded-full lg:bg-linear-to-b ${ACCENTS[i % ACCENTS.length]} lg:to-white/5 lg:text-3xl lg:font-bold lg:text-zinc-500 lg:shadow-soft`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl leading-7 font-medium text-zinc-700 lg:text-3xl lg:leading-tight lg:font-semibold lg:text-neutral-600">
                {program.title}
                {program.subtitle && (
                  <span className="block text-base leading-5 text-neutral-600 lg:text-3xl lg:leading-tight">
                    {program.subtitle}
                  </span>
                )}
              </h3>
            </div>

            <dl className="relative mt-[22px] grid grid-cols-[28px_1fr] items-start gap-x-[17px] gap-y-2.5 lg:mt-0 lg:ml-10 lg:min-w-0 lg:flex-1 lg:grid-cols-[auto_1fr] lg:gap-x-4 lg:gap-y-3">
              {ROWS.map(({ label, key }) =>
                program[key]?.length ? (
                  <Fragment key={key}>
                    <dt className="mt-px flex h-3.5 items-center justify-center rounded-[5px] bg-stone-300/60 text-[8px] font-semibold text-zinc-600 lg:mt-0.5 lg:h-7 lg:w-12 lg:bg-stone-300 lg:text-base">
                      {label}
                    </dt>
                    <dd className="text-[10px] leading-4 font-medium text-stone-500 lg:text-lg lg:leading-8">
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
