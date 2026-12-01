import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#2A2616] border-t-2 border-[#A67E4E] text-[#E7E5B5] mt-12">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left space-y-1">
          <span className="text-2xl font-serif font-bold tracking-wider text-[#F2C166]">
            VAros
          </span>
          <p className="text-xs text-[#E7E5B5]/75">
            Repositorio digital para artistas, curadores y coleccionistas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-[#F2C166] transition-colors">
            Catálogo
          </Link>
          <Link
            to="/mis-obras"
            className="hover:text-[#F2C166] transition-colors"
          >
            Publicar Obra
          </Link>
          <Link
            to="/mis-colecciones"
            className="hover:text-[#F2C166] transition-colors"
          >
            Colecciones
          </Link>
        </div>

        <p className="text-xs text-[#A67E4E]">
          © {new Date().getFullYear()} VAros Galería
        </p>
      </div>
    </footer>
  );
};

export default Footer;