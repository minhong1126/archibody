import AboutDescription from '@/components/about/AboutDescription';
import AboutHistory from '@/components/about/AboutHistory';
import UpButton from '@/components/common/UpButton';

const Page = () => {
  return (
    <>
      <div className="gap-between-sections">
        <AboutDescription />
        <AboutHistory />
      </div>
      <UpButton />
    </>
  );
};

export default Page;
