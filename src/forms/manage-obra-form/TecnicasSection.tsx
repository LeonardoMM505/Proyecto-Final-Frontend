import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { cuisineList } from "@/config/obra-options-config";
import { Controller, useFormContext } from "react-hook-form";
import CuisineCheckbox from "./CuisineCheckbox";
import type { RestaurantFormData } from "./RestaurantFormSchema";

export default function CuisinesSection() {
  const { control } = useFormContext<RestaurantFormData>();

  return (
    <div className="space-y-2">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Cocinas</CardTitle>
        <CardDescription>
          Selecciona el tipo de cocina que sirve tu obra
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Controller
          control={control}
          name="cuisines"
          render={({ field, fieldState }) => (
            <FieldGroup>
              <div className="grid md:grid-cols-5 gap-1">
                {cuisineList.map((cuisineItem) => (
                  <CuisineCheckbox
                    key={cuisineItem}
                    cuisine={cuisineItem}
                    field={field}
                  />
                ))}
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </FieldGroup>
          )}
        />
      </CardContent>
    </div>
  );
}