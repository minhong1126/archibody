import Image from 'next/image';
import aboutImage from '@/public/about/about-image.png';

const AboutDescription = () => {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-[clamp(1.5rem,5vw,4rem)] px-[calc(42/390*100%)] py-[5%] lg:gap-[126px] lg:px-0">
      <Image src={aboutImage} alt="about" className="h-auto w-full" />

      <div className="flex flex-col items-center gap-[clamp(1.5rem,5vw,4rem)] text-center lg:gap-[91px]">
        <div className="text-about leading-about max-w-[clamp(18rem,60vw,45em)] text-center font-normal break-keep text-[#707070] lg:max-w-none lg:whitespace-nowrap">
          <span className="font-semibold">몸</span>은
          <span className="font-semibold"> 건강한 삶</span>을 위한 바탕으로서
          <span className="font-semibold"> 건강한 집</span>을 의미합니다.
          <br />
          그래서 <span className="font-semibold">건축사사무소 몸</span>이
          생각하는
          <span className="font-semibold"> 좋은 집</span>은
          <br className="lg:hidden" /> 따뜻하고 건강하고 아름다운 집,
          <br />
          <br className="lg:hidden" />
          <span className="font-semibold text-neutral-700">
            내 몸에 맞는 집
          </span>
          입니다.
        </div>

        <div className="text-about leading-about max-w-[clamp(18rem,60vw,45em)] text-center font-normal break-keep text-[#707070] lg:max-w-none lg:whitespace-nowrap">
          <span className="font-semibold">집 짓기</span>는 터를 고르고 알맞은
          크기와 형태의 집을
          <br className="lg:hidden" /> 알맞은 자리에 놓고 필요한 것들로 채워
          나가는 것.
          <br />
          <br className="lg:hidden" />
          <span className="font-semibold text-[#4B4B4B]">
            내 집을 짓고 살아간다
          </span>
          는 의미는
          <br className="lg:hidden" /> 우리의 삶을
          <span className="font-semibold"> 우리 모양대로</span> 만들어가는
          즐거운 여정입니다.
          <br />
          <br className="lg:hidden" />
          집을 짓고자 하는 모든 분들께
          <br className="lg:hidden" /> 편안하고 반가운 길동무가 되고 싶습니다.
        </div>
      </div>
    </section>
  );
};

export default AboutDescription;
