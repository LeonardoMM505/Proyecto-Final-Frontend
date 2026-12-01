import { useState} from "react";
import type { Obra } from "@/api/types";
import { TECNICAS_ARTE } from "@/config/obra-options-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  obra?: Obra;
  onSave: (formData: FormData) => Promise<void>;
  onCancel?: () => void;
  isLoading: boolean;
};

const ManageObraForm = ({ obra, onSave, onCancel, isLoading }: Props) => {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tecnica, setTecnica] = useState(TECNICAS_ARTE[0]);
  const [dimensiones, setDimensiones] = useState("");
  const [precio, setPrecio] = useState("");
  const [estado, setEstado] = useState<"disponible" | "vendida">("disponible");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("descripcion", descripcion);
    formData.append("tecnica", tecnica);
    formData.append("dimensiones", dimensiones);
    formData.append("precio", precio);
    formData.append("estado", estado);
    if (imageFile) {
      formData.append("imageFile", imageFile);
    }

    await onSave(formData);

    if (!obra) {
      setTitulo("");
      setDescripcion("");
      setDimensiones("");
      setPrecio("");
      setImageFile(null);
      setPreviewUrl("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-xl border shadow-sm"
    >
      <h2 className="text-xl font-bold">
        {obra ? `Editar: ${obra.titulo}` : "Publicar nueva obra"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label>Título de la obra</Label>
          <Input
            required
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Atardecer en Zacatecas"
          />
        </div>

        <div className="space-y-1">
          <Label>Técnica</Label>
          <select
            value={tecnica}
            onChange={(e) => setTecnica(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {TECNICAS_ARTE.map((tec) => (
              <option key={tec} value={tec}>
                {tec}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <Label>Dimensiones</Label>
          <Input
            required
            value={dimensiones}
            onChange={(e) => setDimensiones(e.target.value)}
            placeholder="Ej. 80 x 60 cm"
          />
        </div>

        <div className="space-y-1">
          <Label>Precio (MXN)</Label>
          <Input
            required
            type="number"
            min={1}
            step="0.01"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Ej. 2500"
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label>Descripción / Historia de la pieza</Label>
        <textarea
          required
          rows={3}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Describe la inspiración, materiales o estado de conservación..."
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
      </div>

      {obra && (
        <div className="space-y-1">
          <Label>Estado</Label>
          <select
            value={estado}
            onChange={(e) =>
              setEstado(e.target.value as "disponible" | "vendida")
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="disponible">Disponible</option>
            <option value="vendida">Vendida</option>
          </select>
        </div>
      )}

      <div className="space-y-2">
        <Label>Imagen de la obra {obra && "(opcional si conservas la actual)"}</Label>
        <Input
          type="file"
          accept="image/*"
          required={!obra}
          onChange={handleFileChange}
        />
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Vista previa"
            className="h-48 w-auto rounded-lg object-cover border mt-2"
          />
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? "Guardando..."
            : obra
            ? "Actualizar obra"
            : "Publicar obra"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

export default ManageObraForm;