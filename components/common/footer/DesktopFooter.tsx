import { ADDRESSES, CEO, CONTACTS, COPYRIGHT } from './footerData';
import SocialLinks from './SocialLinks';

/** 3행 그리드(주소 | 대표·연락처 | 저작권), 열 너비는 내용만큼 + 열 사이 3em */
const DesktopFooter = () => (
  <div className="flex flex-row flex-wrap items-end justify-between gap-y-6 text-[#949494]">
    <div className="grid grid-flow-col auto-cols-max gap-x-[3em] grid-rows-3 gap-y-[0.5em] text-[clamp(14px,1.1vw,18px)] leading-[1.333] whitespace-nowrap">
      <p className="text-[#686868]">주소</p>
      {ADDRESSES.map(({ label, value }) => (
        <p key={label}>
          {label}ㅣ{value}
        </p>
      ))}
      <p className="text-[#686868]">대표ㅣ{CEO}</p>
      {CONTACTS.map(({ label, value }) => (
        <p key={label}>
          {label}. {value}
        </p>
      ))}
      <p className="row-start-3 text-[#686868]">{COPYRIGHT}</p>
    </div>

    <SocialLinks className="gap-8" size="size-8" largeSize="size-12" />
  </div>
);

export default DesktopFooter;
