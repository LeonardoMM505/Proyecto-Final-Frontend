import { Link } from "react-router";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";

export default function MobileNavLinks() {
  const { logout } = useAuth0();

  return (
    <div className="flex flex-col gap-3">
      <Link
        to="/user-profile"
        className="px-3 font-bold text-[#2A2616] hover:text-[#734116]"
      >
        Perfil
      </Link>
      <Link
        to="/mis-obras"
        className="px-3 font-bold text-[#2A2616] hover:text-[#734116]"
      >
        Mis Obras
      </Link>
      <Link
        to="/mis-colecciones"
        className="px-3 font-bold text-[#2A2616] hover:text-[#734116]"
      >
        Mis Colecciones
      </Link>
      <Link
        to="/mis-compras"
        className="px-3 font-bold text-[#2A2616] hover:text-[#734116]"
      >
        Mis Compras
      </Link>
      <Button
        onClick={() => logout()}
        className="font-bold bg-[#734116] text-[#E7E5B5] hover:bg-[#2A2616]"
      >
        Salir
      </Button>
    </div>
  );
}