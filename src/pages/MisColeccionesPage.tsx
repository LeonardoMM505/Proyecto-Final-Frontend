import { useState } from "react";
import {
  useGetMyColecciones,
  useCreateColeccion,
  useUpdateColeccion,
  useDeleteColeccion,
} from "@/api/ColeccionApi";
import { useGetAllObras } from "@/api/ObraApi";
import type { Coleccion } from "@/api/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MisColeccionesPage = () => {
  const { misColecciones, isLoading } = useGetMyColecciones();
  const { obras } = useGetAllObras();
  const { createColeccion, isPending: isCreating } = useCreateColeccion();
  const { updateColeccion, isPending: isUpdating } = useUpdateColeccion();
  const { deleteColeccion } = useDeleteColeccion();

  const [editando, setEditando] = useState<Coleccion | null>(null);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [obrasSeleccionadas, setObrasSeleccionadas] = useState<string[]>([]);
  const [portadaFile, setPortadaFile] = useState<File | null>(null);

  const toggleObra = (obraId: string) => {
    setObrasSeleccionadas((prev) =>
      prev.includes(obraId)
        ? prev.filter((id) => id !== obraId)
        : [...prev, obraId]
    );
  };

  const iniciarEdicion = (col: Coleccion) => {
    setEditando(col);
    setNombre(col.nombre);
    setDescripcion(col.descripcion);
    setObrasSeleccionadas(col.obras.map((o) => o._id));
    setPortadaFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const limpiarFormulario = () => {
    setEditando(null);
    setNombre("");
    setDescripcion("");
    setObrasSeleccionadas([]);
    setPortadaFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("descripcion", descripcion);
    formData.append("obras", JSON.stringify(obrasSeleccionadas));
    if (portadaFile) {
      formData.append("imageFile", portadaFile);
    }

    if (editando) {
      await updateColeccion({ id: editando._id, formData });
    } else {
      await createColeccion(formData);
    }
    limpiarFormulario();
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white p-6 rounded-xl border shadow-sm"
      >
        <h2 className="text-xl font-bold">
          {editando
            ? `Editar colección: ${editando.nombre}`
            : "Crear nueva colección"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Nombre de la colección</Label>
            <Input
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Expresión Contemporánea 2026"
            />
          </div>

          <div className="space-y-1">
            <Label>
              Imagen de portada {editando && "(opcional si mantienes la actual)"}
            </Label>
            <Input
              type="file"
              accept="image/*"
              required={!editando}
              onChange={(e) => setPortadaFile(e.target.files?.[0] || null)}
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label>Descripción curatorial</Label>
          <textarea
            required
            rows={2}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Temática o concepto de esta galería..."
            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label>Selecciona las obras incluidas ({obrasSeleccionadas.length})</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto border rounded-md p-3">
            {obras.map((obra) => (
              <label
                key={obra._id}
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={obrasSeleccionadas.includes(obra._id)}
                  onChange={() => toggleObra(obra._id)}
                />
                <span className="truncate">{obra.titulo}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={isCreating || isUpdating}>
            {editando ? "Actualizar colección" : "Crear colección"}
          </Button>
          {editando && (
            <Button type="button" variant="outline" onClick={limpiarFormulario}>
              Cancelar
            </Button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">
          Mis Colecciones ({misColecciones.length})
        </h2>

        {isLoading ? (
          <p>Cargando colecciones...</p>
        ) : misColecciones.length === 0 ? (
          <p className="text-muted-foreground">
            Todavía no has creado ninguna colección.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {misColecciones.map((col) => (
              <div
                key={col._id}
                className="border rounded-xl overflow-hidden bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={col.portadaUrl}
                    alt={col.nombre}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-lg">{col.nombre}</h3>
                    <p className="text-sm text-slate-600">{col.descripcion}</p>
                    <p className="text-xs font-medium text-slate-500">
                      {col.obras.length} obra(s) en esta colección
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => iniciarEdicion(col)}
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                    onClick={() => {
                      if (window.confirm("¿Eliminar esta colección?")) {
                        deleteColeccion(col._id);
                      }
                    }}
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

export default MisColeccionesPage;