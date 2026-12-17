import { IoLogoInstagram, IoLogoYoutube } from 'react-icons/io';
import Image from 'next/image';
import { StaticImageData } from 'next/image';
import Link from 'next/link';
import blogIcon from '@/public/common/blog-icon.png';

const ADDRESSES = [
  { label: '서울', value: '논현로2길 57 대진빌딩 203호' },
  { label: '원주', value: '강원도 원주시 섭재삼보길 160-15' },
];

const CONTACTS = [
  { label: 'T', value: '010-2338-6557' },
  { label: 'E', value: 'architecturebody@gmail.com' },
];

type SocialLink = {
  href: string;
  label: string;
  size: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: StaticImageData;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://www.instagram.com/archibody/',
    label: 'Instagram',
    size: 'size-3.5 lg:size-8',
    icon: IoLogoInstagram,
  },
  {
    href: 'https://blog.naver.com/archibody',
    label: 'Naver Blog',
    size: 'size-3.5 lg:size-8',
    image: blogIcon,
  },
  {
    href: 'https://www.youtube.com/@%EB%AA%B8%EA%B1%B4%EC%B6%95',
    label: 'YouTube',
    size: 'size-5 lg:size-12',
    icon: IoLogoYoutube,
  },
];

const Bar = () => <span className="text-[#CFCFCF] lg:text-inherit">ㅣ</span>;

const MainFooter = () => {
  return (
    <footer className="px-9 py-10 lg:p-20">
      <div className="flex flex-col gap-5 text-[#949494] lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-y-6">
        {/* 모바일: 한 줄씩 세로 나열 / 데스크탑: 3행 그리드(주소 | 대표·연락처 | 저작권) */}
        <div className="flex flex-col gap-2.5 text-xs leading-3.5 whitespace-nowrap lg:grid lg:grid-flow-col lg:grid-rows-3 lg:gap-x-[5vw] lg:gap-y-2.5 lg:text-[clamp(14px,1.1vw,18px)] lg:leading-6">
          <p className="hidden text-[#686868] lg:block">주소</p>
          {ADDRESSES.map(({ label, value }) => (
            <p key={label}>
              {label}
              <Bar />
              {value}
            </p>
          ))}
          <p className="order-last text-[#686868] lg:order-none">
            대표
            <Bar />
            임보라
          </p>
          {CONTACTS.map(({ label, value }) => (
            <p key={label}>
              {label}. {value}
            </p>
          ))}
          <p className="order-first text-[10px] lg:order-none lg:row-start-3 lg:text-[1em] lg:text-[#686868]">
            © 2026. 건축사사무소 몸. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3.5 lg:gap-8">
          {SOCIAL_LINKS.map(({ href, label, size, icon: Icon, image }) => (
            <Link key={href} href={href} target="_blank" aria-label={label}>
              {Icon ? (
                <Icon className={`${size} text-[#949494]`} />
              ) : (
                image && (
                  <Image
                    src={image}
                    alt=""
                    width={34}
                    height={34}
                    className={size}
                  />
                )
              )}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default MainFooter;
