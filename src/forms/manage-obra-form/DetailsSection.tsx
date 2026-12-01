import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import type { RestaurantFormData } from "./RestaurantFormSchema";

export default function DetailsSection() {
  const { control } = useFormContext<RestaurantFormData>();

  return (
    <div className="space-y-2">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Detalles</CardTitle>
        <CardDescription>
          Ingresa los detalles acerca de tu obra
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <FieldGroup>
          <Controller
            control={control}
            name="obraName"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Nombre</FieldLabel>
                <Input
                  {...field}
                  placeholder="Nombre del obra"
                  className="bg-white"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <div className="flex flex-col md:flex-row gap-4">
          <FieldGroup className="flex-1">
            <Controller
              control={control}
              name="city"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Ciudad</FieldLabel>
                  <Input
                    {...field}
                    placeholder="Ciudad"
                    className="bg-white"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="flex-1">
            <Controller
              control={control}
              name="country"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>País</FieldLabel>
                  <Input
                    {...field}
                    placeholder="País"
                    className="bg-white"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </div>

        <div className="space-y-4">
          <FieldGroup className="max-w-[25%] md:max-w-[50%]">
            <Controller
              control={control}
              name="deliveryPrice"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Precio de entrega ($)</FieldLabel>
                  <Input
                    {...field}
                    placeholder="1.50"
                    className="bg-white"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="max-w-[25%] md:max-w-[50%]">
            <Controller
              control={control}
              name="estimatedDeliveryTime"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Tiempo estimado de entrega (minutos)</FieldLabel>
                  <Input
                    {...field}
                    placeholder="30"
                    className="bg-white"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </div>
      </CardContent>
    </div>
  );
}