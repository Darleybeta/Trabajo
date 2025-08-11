import React from "react";

export default function ItemCarrito({ producto, indice, eliminarDelCarrito }) {
  return (
    <li className="flex justify-between items-center border-b py-2">
      <span>{producto.nombre}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">${producto.precio}</span>
        <button onClick={() => eliminarDelCarrito(indice)} className="text-red-500">X</button>
      </div>
    </li>
  );
}
