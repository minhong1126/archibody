import DesktopFooter from './DesktopFooter';
import MobileFooter from './MobileFooter';

const MainFooter = () => (
  <footer className="px-9 pt-21 pb-10 lg:px-[clamp(40px,7.8vw,150px)] lg:pt-[clamp(80px,8.33vw,160px)] lg:pb-[clamp(40px,4.1vw,79px)]">
    <div className="hidden lg:block">
      <DesktopFooter />
    </div>
    <div className="lg:hidden">
      <MobileFooter />
    </div>
  </footer>
);

export default MainFooter;
