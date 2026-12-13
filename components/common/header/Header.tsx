'use client';

import { usePathname } from 'next/navigation';
import DesktopHeader from './DesktopHeader';
import MobileHeader from './MobileHeader';

const MENU_LINKS = [
  { label: '소개', href: '/about' },
  { label: '프로젝트', href: '/projects' },
  { label: '프로그램', href: '/programs' },
  { label: '문의', href: '/contact' },
];

const MainHeader = () => {
  const pathname = usePathname();

  const activeHref =
    MENU_LINKS.find(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    )?.href ?? null;

  return (
    <header className="text-header-text fixed z-100 flex w-full bg-white">
      <div className="hidden w-full min-[1024px]:flex">
        <DesktopHeader menuItems={MENU_LINKS} activeHref={activeHref} />
      </div>

      <div className="w-full min-[1024px]:hidden">
        <MobileHeader menuItems={MENU_LINKS} activeHref={activeHref} />
      </div>
    </header>
  );
};

export default MainHeader;
