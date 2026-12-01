import { useState } from "react";
import {
  useGetMyObras,
  useCreateObra,
  useUpdateObra,
  useDeleteObra,
} from "@/api/ObraApi";
import type { Obra } from "@/api/types";
import ManageObraForm from "@/forms/manage-obra-form/ManageObraForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const MisObrasPage = () => {
  const { misObras, isLoading } = useGetMyObras();
  const { createObra, isPending: isCreating } = useCreateObra();
  const { updateObra, isPending: isUpdating } = useUpdateObra();
  const { deleteObra, isPending: isDeleting } = useDeleteObra();

  const [obraEditando, setObraEditando] = useState<Obra | null>(null);

  const handleSave = async (formData: FormData) => {
    if (obraEditando) {
      await updateObra({ id: obraEditando._id, obraFormData: formData });
      setObraEditando(null);
    } else {
      await createObra(formData);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("¿Seguro que deseas eliminar esta obra?")) {
      await deleteObra(id);
    }
  };

  return (
    <div className="space-y-8">
      <ManageObraForm
        obra={obraEditando || undefined}
        onSave={handleSave}
        onCancel={obraEditando ? () => setObraEditando(null) : undefined}
        isLoading={isCreating || isUpdating}
      />

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Mis Obras ({misObras.length})</h2>

        {isLoading ? (
          <p>Cargando tus obras...</p>
        ) : misObras.length === 0 ? (
          <p className="text-muted-foreground">
            Aún no has publicado ni adquirido obras.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {misObras.map((obra) => (
              <div
                key={obra._id}
                className="border rounded-xl overflow-hidden bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={obra.imageUrl}
                    alt={obra.titulo}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold">{obra.titulo}</h3>
                      <Badge
                        variant={
                          obra.estado === "disponible" ? "default" : "secondary"
                        }
                      >
                        {obra.estado}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {obra.tecnica} • {obra.dimensiones}
                    </p>
                    <p className="font-semibold text-emerald-700">
                      ${obra.precio.toLocaleString("es-MX")} MXN
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setObraEditando(obra);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                    disabled={isDeleting}
                    onClick={() => handleDelete(obra._id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MisObrasPage;