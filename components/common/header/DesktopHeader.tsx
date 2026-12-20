import Image from 'next/image';
import Link from 'next/link';
import logo from '@/public/common/main-logo.png';

type DesktopHeaderProps = {
  menuItems: {
    label: string;
    href: string;
  }[];
  activeHref: string | null;
};

// 시안(1920px) 기준 메뉴 간격 83/64/83px을 화면 폭에 맞춰 줄임
const desktopMenuGap = [
  'mr-[clamp(44px,4.32vw,83px)]',
  'mr-[clamp(34px,3.33vw,64px)]',
  'mr-[clamp(44px,4.32vw,83px)]',
  '',
];

const DesktopHeader = ({ menuItems, activeHref }: DesktopHeaderProps) => {
  return (
    <div className="relative flex h-24 w-full items-center px-[clamp(40px,7.45vw,143px)]">
      <Link href="/" aria-label="홈으로 이동">
        <Image
          width={171}
          height={26}
          src={logo}
          alt="logo"
          className="h-auto w-[clamp(130px,8.9vw,171px)]"
        />
      </Link>
      {/* 시안처럼 로고 위치와 상관없이 화면 정중앙에 메뉴 배치 */}
      <nav className="absolute top-1/2 left-1/2 flex -translate-1/2 items-center">
        {menuItems.map((item, index) => {
          const isActive = item.href === activeHref;

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`text-center text-[clamp(17px,1.04vw,20px)] ${desktopMenuGap[index]} ${
                isActive ? 'font-bold text-black' : 'font-semibold'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default DesktopHeader;
