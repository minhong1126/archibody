import { ADDRESSES, CEO, CONTACTS, COPYRIGHT } from './footerData';
import SocialLinks from './SocialLinks';

const MobileFooter = () => (
  <div className="flex flex-col gap-5 text-[#949494]">
    <div className="flex flex-col gap-2.5 text-xs leading-3.5 whitespace-nowrap">
      <p className="text-[#686868]">대표 ㅣ{CEO}</p>
      {ADDRESSES.map(({ label, value }) => (
        <p key={label}>
          {label} ㅣ{value}
        </p>
      ))}
      {CONTACTS.map(({ label, value }) => (
        <p key={label}>
          {label}. {value}
        </p>
      ))}
      <p className="mt-9 text-[10px] text-[#686868]">{COPYRIGHT}</p>
    </div>

    <SocialLinks className="gap-3.5" size="size-3.5" largeSize="size-5" />
  </div>
);

export default MobileFooter;
