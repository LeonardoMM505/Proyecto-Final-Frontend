import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth0 } from "@auth0/auth0-react";
import { CircleUserRound } from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";

export default function UserNameMenu() {
  const { user, logout } = useAuth0();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center px-3 py-1.5 rounded-md bg-[#734116]/60 border border-[#A67E4E]/50 text-[#E7E5B5] font-medium hover:text-[#F2C166] gap-2 transition-colors">
        <CircleUserRound className="text-[#F2C166] h-5 w-5" />
        <span className="text-sm">{user?.email}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-[#FAF8EE] border-[#A67E4E] text-[#2A2616]">
        <DropdownMenuItem>
          <Link
            to="/user-profile"
            className="font-semibold hover:text-[#734116] w-full"
          >
            Perfil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link
            to="/mis-obras"
            className="font-semibold hover:text-[#734116] w-full"
          >
            Mis Obras
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link
            to="/mis-colecciones"
            className="font-semibold hover:text-[#734116] w-full"
          >
            Mis Colecciones
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link
            to="/mis-compras"
            className="font-semibold hover:text-[#734116] w-full"
          >
            Mis Compras
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Button
            className="flex flex-1 font-bold bg-[#734116] text-[#E7E5B5] hover:bg-[#2A2616]"
            onClick={() => logout()}
          >
            Salir
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}