export type User = {
  auth0Id?: string;
  email: string;
  name?: string;
};

export type UpdateUser = {
  name: string;
  rol?: "artista" | "coleccionista";
  biografia?: string;
  avatarUrl?: string;
};

export type BackEndUser = {
  _id: string;
  auth0Id: string;
  email: string;
  name: string;
  rol: "artista" | "coleccionista";
  biografia?: string;
  avatarUrl?: string;
};

export type Obra = {
  _id: string;
  user: BackEndUser | string;
  titulo: string;
  descripcion: string;
  tecnica: string;
  dimensiones: string;
  precio: number;
  imageUrl: string;
  estado: "disponible" | "vendida";
  lastUpdated: string;
};

export type Coleccion = {
  _id: string;
  user: BackEndUser | string;
  nombre: string;
  descripcion: string;
  portadaUrl: string;
  obras: Obra[];
  fechaCreacion: string;
};

export type Orden = {
  _id: string;
  obra: Obra;
  comprador: BackEndUser;
  vendedor: BackEndUser;
  monto: number;
  stripeSessionId: string;
  estadoPago: "pendiente" | "pagado" | "cancelado";
  fechaCompra: string;
};