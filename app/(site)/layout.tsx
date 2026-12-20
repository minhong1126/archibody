import Header from '@/components/common/header/Header';

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="w-full flex-1 pt-28 lg:pt-24">{children}</main>
    </>
  );
}
