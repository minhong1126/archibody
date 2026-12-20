'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

/** 주소의 [urlTitle]로 상세 데이터를 불러옴 (못 찾으면 data = null, 실패하면 에러 페이지) */
export const useDetailData = <T>(
  fetcher: (urlTitle: string) => Promise<T | null>,
) => {
  const params = useParams<{ urlTitle: string }>();
  const urlTitle = params?.urlTitle ? decodeURIComponent(params.urlTitle) : '';

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 주소에서 값을 못 읽어도 로딩이 끝나도록
    if (!urlTitle) {
      setLoading(false);
      return;
    }

    fetcher(urlTitle)
      .then(setData)
      // 렌더 중에 다시 던져서 Next.js 에러 페이지로 보냄
      .catch((error) =>
        setData(() => {
          throw error;
        }),
      )
      .finally(() => setLoading(false));
  }, [urlTitle, fetcher]);

  return { data, loading };
};
