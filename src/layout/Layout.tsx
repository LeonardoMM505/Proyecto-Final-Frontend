import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

type Props = {
  children: React.ReactNode;
  showHero?: boolean;
};

const Layout = ({ children, showHero = false }: Props) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#E7E5B5]/25 text-[#2A2616]">
      <Header />
      {showHero && <Hero />}
      <div className="container mx-auto flex-1 py-8 px-4">{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;