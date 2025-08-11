import React from "react";

export default function TarjetaProducto({ producto, agregarAlCarrito }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <img src={producto.imagen} alt={producto.nombre} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold">{producto.nombre}</h3>
      <p className="text-gray-700">${producto.precio}</p>
      <button
        onClick={() => agregarAlCarrito(producto)}
        className="mt-2 px-3 py-2 bg-blue-600 text-white rounded"
      >
        Agregar al carrito
      </button>
    </div>
  );
}
