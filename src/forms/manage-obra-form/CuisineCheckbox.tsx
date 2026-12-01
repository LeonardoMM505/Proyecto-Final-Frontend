import { Checkbox } from "@/components/ui/checkbox";
import { FieldLabel } from "@/components/ui/field";
import type { ControllerRenderProps } from "react-hook-form";
import type { RestaurantFormData } from "./RestaurantFormSchema";

type Props = {
  cuisine: string;
  field: ControllerRenderProps<RestaurantFormData, "cuisines">;
};

export default function CuisineCheckbox({ cuisine, field }: Props) {
  const currentValues = field.value || [];

  return (
    <div className="flex flex-row items-center space-x-2 mt-2">
      <Checkbox
        id={`cuisine-${cuisine}`}
        className="bg-white border-2 border-gray-400 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 data-[state=checked]:text-white cursor-pointer"
        checked={currentValues.includes(cuisine)}
        onCheckedChange={(checked) => {
          if (checked) {
            field.onChange([...currentValues, cuisine]);
          } else {
            field.onChange(
              currentValues.filter((value: string) => value !== cuisine)
            );
          }
        }}
      />
      <FieldLabel
        htmlFor={`cuisine-${cuisine}`}
        className="text-sm font-normal cursor-pointer"
      >
        {cuisine}
      </FieldLabel>
    </div>
  );
}