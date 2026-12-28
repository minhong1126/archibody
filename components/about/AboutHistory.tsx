import Image from 'next/image';
import getCareerHistoryList from '@/feature/about/getCareerHistoryList';
import aboutOwner from '@/public/about/about-owner.png';

/*
  시안 기준: 모바일 384px · 데스크탑 1920px (그 사이는 창 너비에 따라 연속적으로 변함)
  모바일: [대표] / 사진 / 경력 세로 · 데스크탑: [대표] / 사진 | 경력 가로
*/
const AboutHistory = () => {
  const careerHistoryList = getCareerHistoryList();

  return (
    <section className="flex w-full flex-col items-center gap-[clamp(43px,39px_+_1.04vw,59px)] pt-[clamp(2.5rem,6vw,5rem)]">
      {/* 대표 12px → 24px · 이름 16px → 30px */}
      <div className="flex flex-col items-center gap-[clamp(4px,3px_+_0.26vw,8px)] text-center font-semibold">
        <span className="text-[clamp(12px,9px_+_0.781vw,24px)] text-[#686868]">
          대표
        </span>
        <span className="text-[clamp(16px,12.5px_+_0.911vw,30px)] text-[#3F3F3F]">
          건축사 임보라
        </span>
      </div>

      {/* 사진: 모바일 229px(59.6vw) → 데스크탑 806px(42vw, 시안 717px에서 경력이 넘치지 않게 키움), 경력은 모바일에서 사진 왼쪽 끝에 맞춤 */}
      <div className="flex w-[59.6vw] flex-col items-start gap-[clamp(49px,47px_+_0.52vw,57px)] lg:w-auto lg:flex-row lg:items-stretch lg:justify-center">
        <Image
          src={aboutOwner}
          alt="건축사 임보라"
          className="aspect-[717/591] w-full object-cover lg:w-[42vw] lg:self-start"
        />

        {/* 데스크탑: 경력 목록을 사진 높이에 맞춰 위아래 끝까지 고르게 배치 */}
        <ol className="text-body flex flex-col gap-[2em] leading-tight lg:justify-between lg:gap-[1em]">
          {careerHistoryList.map((item, index) => (
            <li
              key={item.year}
              className="flex gap-[clamp(14px,12.5px_+_0.39vw,20px)] text-[0.9em]"
            >
              {/* 점: 8px → 12px, 연도 줄 가운데 */}
              <div className="flex h-[1.25em] items-center">
                <span
                  className="size-[clamp(8px,7px_+_0.26vw,12px)] shrink-0 rounded-full"
                  style={{ backgroundColor: item.dot }}
                />
              </div>

              <div className="flex flex-col gap-[0.65em]">
                <p
                  className={`font-semibold ${
                    index === 0 ? 'text-[#525252]' : 'text-[#6E6E6E]'
                  }`}
                >
                  {item.year}
                </p>
                {/* 긴 경력은 시안처럼 16em(모바일 192px · 데스크탑 320px)에서 줄바꿈 */}
                <p
                  className={`max-w-[16em] font-medium ${
                    index === 0 ? 'text-[#3F3F3F]' : 'text-[#6C6C6C]'
                  }`}
                >
                  {item.role}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AboutHistory;
