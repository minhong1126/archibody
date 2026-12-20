/// <reference types="navermaps" />
'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

type Props = {
  lat: number;
  lng: number;
  zoom?: number;
  className?: string;
};

const KEY_ID = process.env.NEXT_PUBLIC_NAVER_MAP_KEY_ID;

export const NaverMap = ({ lat, lng, zoom = 16, className = '' }: Props) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<() => void>(null);

  // 언마운트 시 화면 폭 리스너 해제
  useEffect(() => () => cleanupRef.current?.(), []);

  const initMap = () => {
    if (!mapRef.current || typeof naver === 'undefined') return;

    const position = new naver.maps.LatLng(lat, lng);
    const map = new naver.maps.Map(mapRef.current, {
      center: position,
      zoom,
      zoomControl: true, // 확대/축소 버튼
      zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT },
    });

    // 확대/축소 바는 lg(1024px) 이상에서만, 화면 폭이 바뀌면 바로 반영
    const lg = window.matchMedia('(min-width: 1024px)');
    const syncZoomControl = () =>
      map.setOptions({ zoomControl: lg.matches });
    syncZoomControl();
    lg.addEventListener('change', syncZoomControl);
    cleanupRef.current = () =>
      lg.removeEventListener('change', syncZoomControl);

    new naver.maps.Marker({ position, map });
  };

  if (!KEY_ID) {
    return (
      <div
        className={`grid place-items-center bg-neutral-100 text-sm text-neutral-500 ${className}`}
      >
        지도를 불러올 수 없습니다.
      </div>
    );
  }

  return (
    <>
      <Script
        src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${KEY_ID}`}
        strategy="afterInteractive"
        onReady={initMap}
      />
      {/* isolate: 지도 내부 z-index가 밖(모바일 메뉴 등) 위로 올라오지 않게 */}
      <div ref={mapRef} className={`isolate ${className}`} />
    </>
  );
};
