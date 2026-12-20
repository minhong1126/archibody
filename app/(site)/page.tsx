import Footer from '@/components/common/footer/Footer';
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
      <Footer />
      <UpButton />
    </>
  );
};

export default Page;
