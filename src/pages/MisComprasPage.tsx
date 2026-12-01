import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";
import {
  useConfirmOrden,
  useGetMyOrdenes,
  useDeleteOrden,
} from "@/api/OrdenApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MisComprasPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtro, setFiltro] = useState<"todas" | "compras" | "ventas">("todas");
  const sessionId = searchParams.get("session_id");
  const confirmedRef = useRef(false);

  const { user } = useAuth0();
  const { confirmOrden } = useConfirmOrden();
  const { ordenes, isLoading } = useGetMyOrdenes();
  const { deleteOrden } = useDeleteOrden();

  useEffect(() => {
    if (sessionId && !confirmedRef.current) {
      confirmedRef.current = true;
      confirmOrden(sessionId).finally(() => {
        searchParams.delete("session_id");
        setSearchParams(searchParams, { replace: true });
      });
    }
  }, [sessionId, confirmOrden, searchParams, setSearchParams]);

  const ordenesFiltradas = ordenes.filter((orden) => {
    const soyComprador = orden.comprador?.email === user?.email;
    if (filtro === "compras") return soyComprador;
    if (filtro === "ventas") return !soyComprador;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Historial de Compras y Ventas</h1>
          <p className="text-sm text-muted-foreground">
            Transacciones procesadas mediante Stripe.
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={filtro === "todas" ? "default" : "outline"}
            onClick={() => setFiltro("todas")}
          >
            Todas ({ordenes.length})
          </Button>
          <Button
            size="sm"
            variant={filtro === "compras" ? "default" : "outline"}
            onClick={() => setFiltro("compras")}
          >
            Mis Compras
          </Button>
          <Button
            size="sm"
            variant={filtro === "ventas" ? "default" : "outline"}
            onClick={() => setFiltro("ventas")}
          >
            Mis Ventas
          </Button>
        </div>
      </div>

      {isLoading ? (
        <p>Cargando historial...</p>
      ) : ordenesFiltradas.length === 0 ? (
        <p className="text-muted-foreground">
          No hay transacciones en esta categoría.
        </p>
      ) : (
        <div className="space-y-4">
          {ordenesFiltradas.map((orden) => {
            const soyComprador = orden.comprador?.email === user?.email;

            return (
              <div
                key={orden._id}
                className="border border-[#A67E4E]/40 rounded-xl p-4 bg-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {orden.obra?.imageUrl && (
                    <img
                      src={orden.obra.imageUrl}
                      alt={orden.obra.titulo}
                      className="h-16 w-16 rounded-lg object-cover border"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold">
                        {orden.obra?.titulo || "Obra eliminada"}
                      </h3>
                      <Badge variant="outline">
                        {soyComprador ? "Compra" : "Venta"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Comprador: {orden.comprador?.name || orden.comprador?.email}{" "}
                      • Vendedor: {orden.vendedor?.name || orden.vendedor?.email}
                    </p>
                    <p className="text-sm font-semibold text-emerald-700 mt-1">
                      ${orden.monto.toLocaleString("es-MX")} MXN
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      orden.estadoPago === "pagado" ? "default" : "secondary"
                    }
                  >
                    {orden.estadoPago.toUpperCase()}
                  </Badge>

                  {orden.estadoPago === "pendiente" && soyComprador && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteOrden(orden._id)}
                    >
                      Cancelar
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

export default MisComprasPage;