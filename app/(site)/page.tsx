import UpButton from '@/components/common/UpButton';
import FirstSection from '@/components/page/FirstSection';
import SecondSection from '@/components/page/SecondSection';

const Page = () => {
  return (
    <>
      <div className="gap-between-sections">
        <FirstSection />
        <SecondSection />
      </div>
      <UpButton />
    </>
  );
};

export default Page;
