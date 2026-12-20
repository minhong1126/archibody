import { IoLogoInstagram, IoLogoYoutube } from 'react-icons/io';
import type { StaticImageData } from 'next/image';
import blogIcon from '@/public/common/blog-icon.png';

export const ADDRESSES = [
  { label: '서울', value: '논현로2길 57 대진빌딩 203호' },
  { label: '원주', value: '강원도 원주시 섭재삼보길 160-15' },
];

export const CONTACTS = [
  { label: 'T', value: '010-2338-6557' },
  { label: 'E', value: 'architecturebody@gmail.com' },
];

export const CEO = '임보라';

export const COPYRIGHT = '© 2026. 건축사사무소 몸. All rights reserved.';

export type SocialLink = {
  href: string;
  label: string;
  /** 큰 아이콘(유튜브)은 다른 크기 */
  large?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  image?: StaticImageData;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://www.instagram.com/archibody/',
    label: 'Instagram',
    icon: IoLogoInstagram,
  },
  {
    href: 'https://blog.naver.com/archibody',
    label: 'Naver Blog',
    image: blogIcon,
  },
  {
    href: 'https://www.youtube.com/@%EB%AA%B8%EA%B1%B4%EC%B6%95',
    label: 'YouTube',
    large: true,
    icon: IoLogoYoutube,
  },
];
