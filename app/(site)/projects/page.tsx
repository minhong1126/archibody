import Footer from '@/components/common/footer/Footer';
import ProjectsListSection from '@/components/projects/ProjectsListSection';

const Page = () => {
  return (
    <>
      <ProjectsListSection />
      <div className="lg:hidden">
        <Footer />
      </div>
    </>
  );
};

export default Page;
