import Footer from '@/components/common/footer/Footer';
import Header from '@/components/common/header/Header';

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      {/* data-fill-screen 페이지(문의)는 데스크탑에서 푸터 포함 한 화면을 채움 */}
      <main className="w-full flex-1 pt-28 lg:pt-24 lg:has-[[data-fill-screen]]:flex lg:has-[[data-fill-screen]]:flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
