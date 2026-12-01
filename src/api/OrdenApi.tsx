import type { Orden } from "./types";
import { useAuth0 } from "@auth0/auth0-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// CREATE: Iniciar sesión de Stripe y redirigir a la pasarela
export const useCreateCheckoutSession = () => {
  const { getAccessTokenSilently } = useAuth0();

  const checkoutRequest = async (obraId: string): Promise<{ url: string }> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/orden/checkout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ obraId }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || "Error al iniciar el pago");
    }
    return response.json();
  };

  const { mutateAsync: createCheckoutSession, isPending } = useMutation({
    mutationFn: checkoutRequest,
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return { createCheckoutSession, isPending };
};

// UPDATE: Confirmar orden tras volver de Stripe
export const useConfirmOrden = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const confirmRequest = async (sessionId: string): Promise<Orden> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/orden/confirmar/${sessionId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error al confirmar el pago");
    }
    return response.json();
  };

  const { mutateAsync: confirmOrden } = useMutation({
    mutationFn: confirmRequest,
    onSuccess: () => {
      toast.success("¡Pago confirmado! La obra ahora es tuya.");
      queryClient.invalidateQueries({ queryKey: ["misOrdenes"] });
      queryClient.invalidateQueries({ queryKey: ["obras"] });
      queryClient.invalidateQueries({ queryKey: ["misObras"] });
    },
  });

  return { confirmOrden };
};

// READ: Historial de compras y ventas
export const useGetMyOrdenes = () => {
  const { getAccessTokenSilently } = useAuth0();

  const getOrdenesRequest = async (): Promise<Orden[]> => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/orden/mis-ordenes`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error al obtener tus órdenes");
    }
    return response.json();
  };

  const { data: ordenes = [], isLoading } = useQuery({
    queryKey: ["misOrdenes"],
    queryFn: getOrdenesRequest,
  });

  return { ordenes, isLoading };
};

// DELETE: Cancelar orden pendiente
export const useDeleteOrden = () => {
  const { getAccessTokenSilently } = useAuth0();
  const queryClient = useQueryClient();

  const deleteRequest = async (id: string) => {
    const accessToken = await getAccessTokenSilently();
    const response = await fetch(`${API_BASE_URL}/api/orden/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      const err = await response.json().catch(() => null);
      throw new Error(err?.message || "No se pudo cancelar la orden");
    }
  };

  const { mutateAsync: deleteOrden } = useMutation({
    mutationFn: deleteRequest,
    onSuccess: () => {
      toast.success("Orden pendiente cancelada");
      queryClient.invalidateQueries({ queryKey: ["misOrdenes"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return { deleteOrden };
};