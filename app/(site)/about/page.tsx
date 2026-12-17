import FirstSection from '@/components/about/FirstSection';
import ThirdSection from '@/components/about/ThirdSection';
import Footer from '@/components/common/Footer';
import UpButton from '@/components/common/UpButton';

const Page = () => {
  return (
    <>
      <div className="gap-between-sections">
        <FirstSection />
        <ThirdSection />
      </div>
      <Footer />
      <UpButton />
    </>
  );
};

export default Page;
