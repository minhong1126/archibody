import AboutDescription from '@/components/about/AboutDescription';
import AboutHistory from '@/components/about/AboutHistory';
import Footer from '@/components/common/footer/Footer';
import UpButton from '@/components/common/UpButton';

const Page = () => {
  return (
    <>
      <div className="gap-between-sections">
        <AboutDescription />
        <AboutHistory />
      </div>
      <Footer />
      <UpButton />
    </>
  );
};

export default Page;
