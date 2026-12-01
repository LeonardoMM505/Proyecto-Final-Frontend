import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useGetAllObras } from "@/api/ObraApi";
import { useCreateCheckoutSession } from "@/api/OrdenApi";
import { TECNICAS_ARTE } from "@/config/obra-options-config";
import type { BackEndUser } from "@/api/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [tecnica, setTecnica] = useState("Todas");

  const { isAuthenticated, loginWithRedirect, user: auth0User } = useAuth0();
  const { obras, isLoading } = useGetAllObras(search, tecnica);
  const { createCheckoutSession, isPending: isCheckingOut } =
    useCreateCheckoutSession();

  const handleComprar = async (obraId: string) => {
    if (!isAuthenticated) {
      await loginWithRedirect();
      return;
    }
    await createCheckoutSession(obraId);
  };

  return (
    <div className="space-y-8">
      {/* Encabezado y filtros */}
      <div className="bg-[#2A2616] border border-[#A67E4E] text-[#E7E5B5] rounded-2xl p-8 space-y-4 shadow-md">
  <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-[#F2C166]">
    VAros — Repositorio y Galería de Arte
  </h1>
  <p className="text-[#E7E5B5]/85 max-w-2xl">
    Explora obras originales, organiza exposiciones curadas y adquiere
    piezas verificadas de forma segura.
  </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Input
            placeholder="Buscar obra por título..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white text-slate-900"
          />
          <select
            value={tecnica}
            onChange={(e) => setTecnica(e.target.value)}
            className="h-10 rounded-md px-3 text-sm bg-white text-slate-900"
          >
            <option value="Todas">Todas las técnicas</option>
            {TECNICAS_ARTE.map((tec) => (
              <option key={tec} value={tec}>
                {tec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid de obras */}
      {isLoading ? (
        <p className="text-center text-muted-foreground py-12">
          Cargando catálogo de obras...
        </p>
      ) : obras.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">
          No se encontraron obras con esos criterios.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {obras.map((obra) => {
            const autor =
              typeof obra.user === "object" ? (obra.user as BackEndUser) : null;
            const esMia = autor?.email && autor.email === auth0User?.email;

            return (
              <div
                key={obra._id}
                className="border border-[#A67E4E]/40 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 w-full bg-slate-100">
                    <img
                      src={obra.imageUrl}
                      alt={obra.titulo}
                      className="h-full w-full object-cover"
                    />
                    <Badge
                      className="absolute top-3 right-3"
                      variant={
                        obra.estado === "disponible" ? "default" : "secondary"
                      }
                    >
                      {obra.estado === "disponible" ? "Disponible" : "Vendida"}
                    </Badge>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg leading-tight">
                        {obra.titulo}
                      </h3>
                      <span className="font-bold text-emerald-700 whitespace-nowrap">
                        ${obra.precio.toLocaleString("es-MX")} MXN
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {obra.tecnica} • {obra.dimensiones}
                    </p>

                    <p className="text-sm text-slate-600 line-clamp-2">
                      {obra.descripcion}
                    </p>

                    {autor && (
                      <p className="text-xs text-slate-500 pt-1">
                        Propietario / Artista:{" "}
                        <span className="font-medium">
                          {autor.name || autor.email}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0">
                  {obra.estado === "vendida" ? (
                    <Button disabled className="w-full" variant="secondary">
                      Obra adquirida
                    </Button>
                  ) : esMia ? (
                    <Button disabled className="w-full" variant="outline">
                      Es tu obra
                    </Button>
                  ) : (
                   <Button
  className="w-full bg-[#734116] text-[#E7E5B5] hover:bg-[#2A2616] font-semibold"
  disabled={isCheckingOut}
  onClick={() => handleComprar(obra._id)}
>
  {isAuthenticated
    ? "Adquirir con Stripe"
    : "Inicia sesión para comprar"}
</Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HomePage;