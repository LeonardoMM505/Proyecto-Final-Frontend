import { Link } from "react-router";
import MobileNav from "./MobileNav";
import MainNav from "./MainNav";

const Header = () => {
  return (
    <header className="bg-[#2A2616] border-b-2 border-[#A67E4E] py-4 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-baseline gap-2.5 group">
          <span className="text-2xl md:text-3xl font-serif font-bold tracking-wider text-[#F2C166] group-hover:text-[#E7E5B5] transition-colors">
            VAros
          </span>
          <span className="hidden sm:inline-block text-xs uppercase tracking-[0.2em] text-[#E7E5B5]/80 border-l border-[#A67E4E] pl-2.5">
            Galería &amp; Repositorio
          </span>
        </Link>

        <div className="md:hidden text-[#E7E5B5]">
          <MobileNav />
        </div>
        <div className="hidden md:block">
          <MainNav />
        </div>
      </div>
    </header>
  );
};

export default Header;