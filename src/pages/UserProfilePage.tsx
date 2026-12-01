import UserProfileForm from "@/forms/user-profile-form/UserProfileForm";
import { useGetUser, useUpdateUser } from "@/api/UserApi";
import LoadingButton from "@/components/LoadingButton";

export default function UserProfilePage() {
  const { getUser, isLoading: isGetLoading } = useGetUser();
  // Cambiamos "updateUser" por "mutate: updateUser"
  const { mutate: updateUser, isPending: isUpdateLoading } = useUpdateUser();

  if (isGetLoading) {
    return <LoadingButton />;
  }

  if (!getUser) {
    return <span>No se pudo cargar el perfil del usuario</span>;
  }

  return (
    <UserProfileForm
      getUser={getUser}
      onSave={updateUser}
      isLoading={isUpdateLoading}
    />
  );
}