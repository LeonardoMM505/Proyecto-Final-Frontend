import { AspectRatio } from "@/components/ui/aspect-ratio";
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
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import type { RestaurantFormData } from "./RestaurantFormSchema";

export default function ImageSection() {
  const { control, watch } = useFormContext<RestaurantFormData>();

  const existingImageUrl = watch("imageUrl");

  return (
    <div className="space-y-2">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Imagen</CardTitle>
        <CardDescription>
          Agrega una imagen que se mostrará en la lista de resultados de
          búsqueda de tu obra. Agregar una nueva imagen sobrescribirá la
          existente.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-8 md:w-[50%]">
          {existingImageUrl && (
            <AspectRatio ratio={16 / 9}>
              <img
                src={existingImageUrl}
                alt="Imagen del obra"
                className="rounded-md object-cover h-full w-full"
              />
            </AspectRatio>
          )}

          <FieldGroup>
            <Controller
              control={control}
              name="imageFile"
              render={({ field, fieldState }) => (
                <Field>
                  <Input
                    className="bg-white"
                    type="file"
                    accept=".jpg, .jpeg, .png"
                    onChange={(event) =>
                      field.onChange(
                        event.target.files ? event.target.files[0] : null
                      )
                    }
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