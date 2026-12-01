import type { Obra } from "./types";
import { useAuth0 } from "@auth0/auth0-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// READ: Catálogo público con filtros
export const useGetAllObras = (search = "", tecnica = "") => {
  const getAllObrasRequest = async (): Promise<Obra[]> => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (tecnica && tecnica !== "Todas") params.append("tecnica", tecnica);

    const response = await fetch(`${API_BASE_URL}/api/obra?${params.toString()}`);
    if (!response.ok) {
      throw new Error("Error al obtener las obras");
    }
    return response.json();
  };

  const { data: obras = [], isLoading } = useQuery({
    queryKey: ["obras", search, tecnica],
    queryFn: getAllObrasRequest,
  });

  return { obras, isLoading };
};

// READ: Mis obras (privado)
export const useGetMyObras = () => {
  const { getAccessTokenSilently } = useAuth0();

  const getMyObrasRequest = async (): Promise<Obra[]> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/obra/mis-obras`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error al obtener tus obras");
    }
    return response.json();
  };

  const { data: misObras = [], isLoading } = useQuery({
    queryKey: ["misObras"],
    queryFn: getMyObrasRequest,
  });

  return { misObras, isLoading };
};

// CREATE
export const useCreateObra = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const createObraRequest = async (obraFormData: FormData): Promise<Obra> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/obra`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: obraFormData,
    });

    if (!response.ok) {
      throw new Error("Error al publicar la obra");
    }
    return response.json();
  };

  const { mutateAsync: createObra, isPending } = useMutation({
    mutationFn: createObraRequest,
    onSuccess: () => {
      toast.success("¡Obra publicada correctamente!");
      queryClient.invalidateQueries({ queryKey: ["obras"] });
      queryClient.invalidateQueries({ queryKey: ["misObras"] });
    },
    onError: () => {
      toast.error("No se pudo publicar la obra");
    },
  });

  return { createObra, isPending };
};

// UPDATE
export const useUpdateObra = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const updateObraRequest = async ({
    id,
    obraFormData,
  }: {
    id: string;
    obraFormData: FormData;
  }): Promise<Obra> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/obra/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: obraFormData,
    });

    if (!response.ok) {
      throw new Error("Error al actualizar la obra");
    }
    return response.json();
  };

  const { mutateAsync: updateObra, isPending } = useMutation({
    mutationFn: updateObraRequest,
    onSuccess: () => {
      toast.success("Obra actualizada");
      queryClient.invalidateQueries({ queryKey: ["obras"] });
      queryClient.invalidateQueries({ queryKey: ["misObras"] });
    },
    onError: () => {
      toast.error("No se pudo actualizar la obra");
    },
  });

  return { updateObra, isPending };
};

// DELETE
export const useDeleteObra = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const deleteObraRequest = async (id: string) => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/obra/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error al eliminar la obra");
    }
  };

  const { mutateAsync: deleteObra, isPending } = useMutation({
    mutationFn: deleteObraRequest,
    onSuccess: () => {
      toast.success("Obra eliminada");
      queryClient.invalidateQueries({ queryKey: ["obras"] });
      queryClient.invalidateQueries({ queryKey: ["misObras"] });
    },
    onError: () => {
      toast.error("No se pudo eliminar la obra");
    },
  });

  return { deleteObra, isPending };
};