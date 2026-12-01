import type { Coleccion } from "./types";
import { useAuth0 } from "@auth0/auth0-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const useGetAllColecciones = () => {
  const getAllRequest = async (): Promise<Coleccion[]> => {
    const response = await fetch(`${API_BASE_URL}/api/coleccion`);
    if (!response.ok) throw new Error("Error al obtener colecciones");
    return response.json();
  };

  const { data: colecciones = [], isLoading } = useQuery({
    queryKey: ["colecciones"],
    queryFn: getAllRequest,
  });

  return { colecciones, isLoading };
};

export const useGetMyColecciones = () => {
  const { getAccessTokenSilently } = useAuth0();

  const getMyRequest = async (): Promise<Coleccion[]> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/coleccion/mis-colecciones`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) throw new Error("Error al obtener tus colecciones");
    return response.json();
  };

  const { data: misColecciones = [], isLoading } = useQuery({
    queryKey: ["misColecciones"],
    queryFn: getMyRequest,
  });

  return { misColecciones, isLoading };
};

export const useCreateColeccion = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const createRequest = async (formData: FormData): Promise<Coleccion> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/coleccion`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
      body: formData,
    });
    if (!response.ok) throw new Error("Error al crear la colección");
    return response.json();
  };

  const { mutateAsync: createColeccion, isPending } = useMutation({
    mutationFn: createRequest,
    onSuccess: () => {
      toast.success("¡Colección creada!");
      queryClient.invalidateQueries({ queryKey: ["colecciones"] });
      queryClient.invalidateQueries({ queryKey: ["misColecciones"] });
    },
    onError: () => toast.error("No se pudo crear la colección"),
  });

  return { createColeccion, isPending };
};

export const useUpdateColeccion = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const updateRequest = async ({
    id,
    formData,
  }: {
    id: string;
    formData: FormData;
  }): Promise<Coleccion> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/coleccion/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${accessToken}` },
      body: formData,
    });
    if (!response.ok) throw new Error("Error al actualizar la colección");
    return response.json();
  };

  const { mutateAsync: updateColeccion, isPending } = useMutation({
    mutationFn: updateRequest,
    onSuccess: () => {
      toast.success("Colección actualizada");
      queryClient.invalidateQueries({ queryKey: ["colecciones"] });
      queryClient.invalidateQueries({ queryKey: ["misColecciones"] });
    },
    onError: () => toast.error("No se pudo actualizar la colección"),
  });

  return { updateColeccion, isPending };
};

export const useDeleteColeccion = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const deleteRequest = async (id: string) => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/coleccion/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) throw new Error("Error al eliminar la colección");
  };

  const { mutateAsync: deleteColeccion, isPending } = useMutation({
    mutationFn: deleteRequest,
    onSuccess: () => {
      toast.success("Colección eliminada");
      queryClient.invalidateQueries({ queryKey: ["colecciones"] });
      queryClient.invalidateQueries({ queryKey: ["misColecciones"] });
    },
    onError: () => toast.error("No se pudo eliminar la colección"),
  });

  return { deleteColeccion, isPending };
};