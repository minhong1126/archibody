// sanity/schemaTypes/programSchema.ts
// 프로그램 소개 (/programs): 제목 · 대상 · 방식 · 기간 · 신청
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { defineArrayMember, defineField, defineType } from 'sanity';

/** 한두 줄 설명: 강조(굵게)만 가능, Shift + Enter로 줄바꿈 */
const shortText = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{ title: '기본', value: 'normal' }],
        lists: [],
        marks: {
          decorators: [{ title: '강조', value: 'strong' }],
          annotations: [],
        },
      }),
    ],
    validation: (Rule) => Rule.required(),
  });

export const programSchema = defineType({
  name: 'program',
  title: '프로그램',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'program' }),
    defineField({
      name: 'title',
      title: '제목',
      description: '예: 몸건축 워크샵',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: '부제',
      description: '제목 아래 줄. 예: 원주 오픈하우스',
      type: 'string',
    }),
    shortText('target', '대상', '예: 예비 건축주 또는 건축에 관심 있는 누구나'),
    shortText(
      'method',
      '방식',
      "예: 원주 'ㄷ자 집'에서 집짓는 이야기 (강조할 부분은 선택 후 B)",
    ),
    shortText('period', '기간', '예: 연간 6회'),
    shortText(
      'application',
      '신청',
      '예: 전화 • 문자 • 이메일 신청 (회별 최대 5팀)',
    ),
  ],
  // 번호(01, 02…)는 입력하지 않고 Sanity가 주는 순서대로 자동으로 붙음
  preview: { select: { title: 'title', subtitle: 'subtitle' } },
});
