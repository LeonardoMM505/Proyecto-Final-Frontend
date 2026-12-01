import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import UserNameMenu from "./UserNameMenu";

const MainNav = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  return (
    <nav className="flex items-center gap-6">
      <Link
        to="/"
        className="text-sm font-medium text-[#E7E5B5] hover:text-[#F2C166] transition-colors"
      >
        Catálogo
      </Link>

      {isAuthenticated ? (
        <UserNameMenu />
      ) : (
        <Button
          onClick={async () => await loginWithRedirect()}
          className="bg-[#F2C166] text-[#2A2616] font-bold hover:bg-[#E7E5B5] transition-colors"
        >
          Iniciar sesión
        </Button>
      )}
    </nav>
  );
};

export default MainNav;