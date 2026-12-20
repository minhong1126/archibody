import Image from 'next/image';
import Link from 'next/link';
import { SOCIAL_LINKS } from './footerData';

/** 소셜 아이콘 줄 (크기·간격은 모바일/데스크탑에서 넘겨줌) */
const SocialLinks = ({
  className,
  size,
  largeSize,
}: {
  className: string;
  size: string;
  largeSize: string;
}) => (
  <div className={`flex items-center ${className}`}>
    {SOCIAL_LINKS.map(({ href, label, large, icon: Icon, image }) => {
      const iconSize = large ? largeSize : size;
      return (
        <Link key={href} href={href} target="_blank" aria-label={label}>
          {Icon ? (
            <Icon className={`${iconSize} text-[#949494]`} />
          ) : (
            image && (
              <Image
                src={image}
                alt=""
                width={34}
                height={34}
                className={iconSize}
              />
            )
          )}
        </Link>
      );
    })}
  </div>
);

export default SocialLinks;
