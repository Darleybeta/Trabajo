import React from "react";
import TarjetaProducto from "./TarjetaProducto";

export default function ListaProductos({ productos, agregarAlCarrito }) {
  return (
    <div className="col-span-2">
      <h2 className="text-2xl font-bold mb-4">Catálogo de Productos</h2>
      <div className="grid grid-cols-2 gap-4">
        {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} agregarAlCarrito={agregarAlCarrito} />
        ))}
      </div>
    </div>
  );
}
