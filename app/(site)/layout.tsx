import Header from '@/components/common/header/Header';

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="w-full flex-1 pt-20 lg:p-24">{children}</main>
    </>
  );
}
