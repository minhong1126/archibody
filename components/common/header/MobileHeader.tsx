'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { HiBars3, HiChevronLeft } from 'react-icons/hi2';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/public/common/main-logo.png';

type MobileHeaderProps = {
  menuItems: {
    label: string;
    href: string;
  }[];
  activeHref: string | null;
};

const MobileHeader = ({ menuItems, activeHref }: MobileHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // portal은 클라이언트에서만 document.body에 접근 가능
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // 메뉴 열려있는 동안 배경 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <div
        className={`relative flex h-28 w-full items-center justify-center overflow-hidden bg-white ${isMenuOpen ? 'hidden' : ''}`}
      >
        <Link
          href="/"
          aria-label="홈으로 이동"
          className="absolute top-1/2 left-1/2 -translate-1/2"
        >
          <Image width={123} height={18} src={logo} alt="logo" />
        </Link>

        <button
          type="button"
          aria-label="메뉴 열기"
          onClick={() => setIsMenuOpen(true)}
          className="absolute top-1/2 right-6.75 -translate-y-1/2"
        >
          <HiBars3 className="size-5 text-neutral-400" />
        </button>
      </div>

      {mounted &&
        createPortal(
          <div
            className={`text-header-text fixed inset-0 z-200 h-screen w-full bg-white transition-transform duration-300 ease-in-out ${
              isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
            aria-hidden={!isMenuOpen}
          >
            <div className="relative flex h-28 w-full items-center justify-center">
              <Link
                href="/"
                aria-label="홈으로 이동"
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-1/2 left-1/2 -translate-1/2"
              >
                <Image width={123} height={18} src={logo} alt="logo" />
              </Link>

              <button
                type="button"
                aria-label="뒤로가기"
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-1/2 left-6.75 -translate-y-1/2"
              >
                <HiChevronLeft className="size-5" height={15} width={9} />
              </button>
            </div>

            <nav className="flex flex-col items-start justify-start gap-5 px-8.25 pt-11.25 text-[clamp(14px,3.5vw,24px)]">
              {menuItems.map((item) => {
                const isActive = item.href === activeHref;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`self-stretch text-left text-sm ${
                      isActive ? 'font-bold text-black' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
};

export default MobileHeader;
