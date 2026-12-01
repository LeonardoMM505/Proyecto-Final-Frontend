import { z } from "zod";

export const formSchema = z
  .object({
    obraName: z
      .string({ error: "El nombre del obra es requerido" })
      .min(1, "El nombre del obra es requerido"),
    city: z
      .string({ error: "La ciudad es requerida" })
      .min(1, "La ciudad es requerida"),
    country: z
      .string({ error: "El país es requerido" })
      .min(1, "El país es requerido"),
    deliveryPrice: z.coerce.number<number>({
      error: "El precio de entrega debe ser un número válido",
    }),
    estimatedDeliveryTime: z.coerce.number<number>({
      error: "El tiempo estimado de entrega debe ser un número válido",
    }),
    cuisines: z.array(z.string()).nonempty({
      message: "Por favor seleccione al menos un tipo de cocina",
    }),
    menuItems: z.array(
      z.object({
        name: z.string().min(1, "El nombre es requerido"),
        price: z.coerce.number<number>().min(1, "El precio es requerido"),
      })
    ),
    imageUrl: z.string().optional(),
    imageFile: z
      .instanceof(File, { message: "La imagen es requerida" })
      .optional(),
  })
  .refine((data) => data.imageUrl || data.imageFile, {
    message: "Se debe proporcionar una URL de imagen o un archivo de imagen",
    path: ["imageFile"],
  });

export type RestaurantFormData = z.infer<typeof formSchema>;