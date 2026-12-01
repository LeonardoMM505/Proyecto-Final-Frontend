import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "sonner";
import type { User, UpdateUser, BackEndUser } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useGetUser() {
  const { getAccessTokenSilently } = useAuth0();

  const getUserRequest = async (): Promise<BackEndUser> => {
    const accessToken = await getAccessTokenSilently();
    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      throw new Error('Error al obtener el usuario');
    }
    return res.json();
  };

  const { data: getUser, isLoading, error } = useQuery({
    queryKey: ['fetchCurrentUser'],
    queryFn: getUserRequest,
  });

  if (error) {
    toast.error(error.toString());
  }

  return { getUser, isLoading };
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const createUserRequest = async (user: User) => {
    const accessToken = await getAccessTokenSilently();
    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      throw new Error('Error al crear el usuario');
    }
    return res.json();
  };

  return useMutation({
    mutationFn: createUserRequest,
    onError: (err) => {
      toast.error('Error al crear el usuario');
      console.log(err);
    },
    onSuccess: (user) => {
      console.log(user);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const updateUserRequest = async (formData: UpdateUser) => {
    const accessToken = await getAccessTokenSilently();
    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      throw new Error('Error al actualizar el usuario');
    }
    return res.json();
  };

  return useMutation({
    mutationFn: updateUserRequest,
    onError: (err) => {
      toast.error('Error al actualizar el perfil');
      console.log(err);
    },
    onSuccess: () => {
      toast.success('Perfil de usuario actualizado!');
      queryClient.invalidateQueries({ queryKey: ['fetchCurrentUser'] });
    },
  });
}

export function useDeleteUser() {
  const { getAccessTokenSilently, logout } = useAuth0();

  const deleteUserRequest = async () => {
    const accessToken = await getAccessTokenSilently();
    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!res.ok) {
      throw new Error("Error al eliminar el usuario");
    }
  };

  return useMutation({
    mutationFn: deleteUserRequest,
    onError: (err) => {
      toast.error("No se pudo eliminar la cuenta");
      console.log(err);
    },
    onSuccess: () => {
      toast.success("Cuenta eliminada correctamente");
      logout({ logoutParams: { returnTo: window.location.origin } });
    },
  });
}