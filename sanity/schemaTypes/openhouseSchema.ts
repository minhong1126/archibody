// sanity/schemaTypes/openHouse.ts
import { defineArrayMember, defineField, defineType } from 'sanity';

const kstDateTime = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso))
    : '';

export const openhouseSchema = defineType({
  name: 'openHouse',
  title: '오픈하우스',
  type: 'document',
  fields: [
    // ───────── 기본 정보 (목록 카드 + 상세 상단) ─────────
    defineField({
      name: 'title',
      title: '제목',
      description:
        '형식: 한 줄 텍스트 (연도 + 지역 + 오픈하우스) · 예: 2026 원주 호저면 오픈하우스',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'urlTitle',
      title: '페이지 이름',
      description:
        '상세 페이지 주소에 쓰입니다. 형식: 영문 소문자·숫자·하이픈(-)만, 공백·한글 불가 · 예: 2026-wonju-hojeo',
      type: 'slug',
      options: { maxLength: 96 },
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : '영문 소문자, 숫자, 하이픈(-)만 사용할 수 있어요.',
        ),
    }),
    defineField({
      name: 'subtitle',
      title: '부제',
      description: '형식: 짧은 한 줄 텍스트 · 예: 신축 오픈하우스',
      type: 'string',
    }),
    defineField({
      name: 'thumbnail',
      title: '포스터 이미지',
      description:
        '목록 카드와 상세 페이지 상단에 사용됩니다. 형식: JPG·PNG·WEBP, 정사각형(1:1) 1200×1200px 이상 권장',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: '대체 텍스트', type: 'string' }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    // ───────── 일시 (회차) ─────────
    defineField({
      name: 'sessions',
      title: '일시 (회차)',
      description:
        '형식: 회차별 날짜·시간 (최소 1개). 회차 순서대로 추가하세요. 목록·상세 페이지의 날짜(예: 2025.10.19-10.20)가 여기서 만들어집니다.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'session',
          fields: [
            defineField({
              name: 'startAt',
              title: '시작 일시',
              description:
                '형식: YYYY.MM.DD HH:mm (30분 단위) · 예: 2026.02.08 10:00',
              type: 'datetime',
              options: {
                dateFormat: 'YYYY.MM.DD',
                timeFormat: 'HH:mm',
                timeStep: 30,
              },
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { startAt: 'startAt', endAt: 'endAt' },
            prepare: ({ startAt, endAt }) => ({
              title: kstDateTime(startAt),
              subtitle: endAt ? `~ ${kstDateTime(endAt)}` : undefined,
            }),
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  orderings: [
    {
      title: '날짜 최신순',
      name: 'firstSessionDesc',
      by: [{ field: 'sessions.0.startAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      startAt: 'sessions.0.startAt',
      media: 'thumbnail',
    },
    prepare: ({ title, subtitle, startAt, media }) => ({
      title,
      subtitle: [kstDateTime(startAt), subtitle].filter(Boolean).join(' · '),
      media,
    }),
  },
});
