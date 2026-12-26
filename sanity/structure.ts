import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import type { StructureResolver } from 'sanity/structure';

// 끌어서 순서 변경: 처음 한 번은 목록 우측 상단 메뉴에서 "Reset Order" 실행
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      orderableDocumentListDeskItem({ type: 'project', title: '프로젝트', S, context }),
      orderableDocumentListDeskItem({ type: 'program', title: '프로그램', S, context }),
    ]);
