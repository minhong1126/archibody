'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

/** 주소의 [urlTitle]로 상세 데이터를 불러옴 (못 찾거나 실패하면 data = null) */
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
      .catch((error) =>
        console.error('상세 데이터를 불러오지 못했습니다:', error),
      )
      .finally(() => setLoading(false));
  }, [urlTitle, fetcher]);

  return { data, loading };
};
