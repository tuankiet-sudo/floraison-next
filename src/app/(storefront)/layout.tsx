import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function StorefrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <div className="pt-[120px]" />
      {children}
      <Footer />
    </>
  );
}
