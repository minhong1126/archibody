// feature/programs/getProgramList.ts
// 프로그램 소개 목록 (/programs)

import type { PortableTextBlock } from 'next-sanity';
import { client } from '@/sanity/lib/client';

export type Program = {
  _id: string;
  title: string;
  subtitle?: string;
  target?: PortableTextBlock[];
  method?: PortableTextBlock[];
  period?: PortableTextBlock[];
  application?: PortableTextBlock[];
};

const PROGRAM_LIST_QUERY = `*[_type == "program"] | order(orderRank) {
  _id, title, subtitle, target, method, period, application
}`;

export const getProgramList = () => client.fetch<Program[]>(PROGRAM_LIST_QUERY);
