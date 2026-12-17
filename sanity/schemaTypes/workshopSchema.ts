// sanity/schemaTypes/workshopPost.ts
// 몸건축 워크샵 · 원주 오픈하우스 (/programs/workshop)
import { defineField, defineType } from 'sanity';

export const workshopSchema = defineType({
  name: 'workshopPost',
  title: '워크샵',
  type: 'document',
  fields: [
    // ───────── 기본 정보 (목록 + 상세 상단) ─────────
    defineField({
      name: 'title',
      title: '제목',
      description:
        '예: 6월 오픈하우스 & 워크샵 (Enter로 줄바꿈하면 데스크탑 목록에서만 줄이 바뀝니다)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'urlTitle',
      title: '페이지 이름',
      description:
        '상세 페이지 주소에 쓰이는 영문 이름입니다. (예: 2026-06-workshop)',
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
      name: 'startAt',
      title: '시작 일시',
      description:
        '행사 날짜와 시작 시간. 정렬과 목록·상세 페이지 날짜에 사용됩니다.',
      type: 'datetime',
      options: { dateFormat: 'YYYY.MM.DD', timeFormat: 'HH:mm', timeStep: 30 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: '부제',
      description: '예: 내 몸에 맞는 집짓기 A to Z',
      type: 'string',
    }),
    defineField({
      name: 'thumbnail',
      title: '포스터 이미지',
      description: '목록 카드와 상세 페이지 상단에 사용됩니다.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: '대체 텍스트', type: 'string' }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    {
      title: '날짜 최신순',
      name: 'startAtDesc',
      by: [{ field: 'startAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', startAt: 'startAt', media: 'thumbnail' },
    prepare: ({ title, startAt, media }) => ({
      title,
      subtitle: startAt
        ? new Intl.DateTimeFormat('ko-KR', {
            timeZone: 'Asia/Seoul',
            dateStyle: 'medium',
            timeStyle: 'short',
          }).format(new Date(startAt))
        : undefined,
      media,
    }),
  },
});
