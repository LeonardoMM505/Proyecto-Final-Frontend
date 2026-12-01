import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import type { BackEndUser } from "@/api/types";

const formSchema = z.object({
  email: z.string().optional(),
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  address: z.string().min(1, "La dirección es requerida"),
  city: z.string().min(1, "La ciudad es requerida"),
  country: z.string().min(1, "El país es requerido"),
});

export type UserFormData = z.infer<typeof formSchema>;

type Props = {
  getUser?: BackEndUser;
  onSave: (userProfileData: UserFormData) => void;
  isLoading?: boolean;
};

export default function UserProfileForm({ getUser, onSave, isLoading }: Props) {
  const form = useForm<UserFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: getUser,
  });

  useEffect(() => {
    form.reset(getUser);
  }, [getUser, form]);

  const onSubmit = (values: UserFormData) => {
    onSave(values);
  };

  return (
    <Card className="bg-slate-50">
      <form id="user-profile-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-4">
        <CardHeader>
          <CardTitle>Perfil del Usuario</CardTitle>
          <CardDescription>Visualiza y actualiza la información de tu cuenta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input {...field} disabled className="bg-white" />
                  <FieldError />
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field }) => (
                <Field className="mt-4">
                  <FieldLabel>Nombre</FieldLabel>
                  <Input {...field} className="bg-white" />
                  <FieldError />
                </Field>
              )}
            />
          </FieldGroup>

          <div className="flex flex-col md:flex-row gap-4">
            <FieldGroup className="flex-1">
              <Controller
                name="address"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Dirección</FieldLabel>
                    <Input {...field} className="bg-white" />
                    <FieldError />
                  </Field>
                )}
              />
            </FieldGroup>

            <FieldGroup className="flex-1">
              <Controller
                name="city"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Ciudad</FieldLabel>
                    <Input {...field} className="bg-white" />
                    <FieldError />
                  </Field>
                )}
              />
            </FieldGroup>

            <FieldGroup className="flex-1">
              <Controller
                name="country"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel>País</FieldLabel>
                    <Input {...field} className="bg-white" />
                    <FieldError />
                  </Field>
                )}
              />
            </FieldGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Field>
            <Button type="submit" className="bg-orange-500 text-white font-bold" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Actualizar"}
            </Button>
          </Field>
        </CardFooter>
      </form>
    </Card>
  );
}