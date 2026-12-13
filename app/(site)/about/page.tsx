import FirstSection from '@/components/about/FirstSection';
import SecondSection from '@/components/about/SecondSection';
import ThirdSection from '@/components/about/ThirdSection';
import Footer from '@/components/common/Footer';
import UpButton from '@/components/common/UpButton';

const Page = () => {
  return (
    <>
      <div className="gap-between-sections">
        <FirstSection />
        <SecondSection />
        <ThirdSection />
      </div>
      <Footer />
      <UpButton />
    </>
  );
};

export default Page;
