import React from "react";
import ItemCarrito from "./ItemCarrito";

export default function Carrito({ carrito, eliminarDelCarrito, total }) {
  return (
    <div className="border rounded-lg p-4 shadow-md bg-white">
      <h2 className="text-xl font-bold mb-4">Carrito de Compras</h2>
      {carrito.length === 0 ? (
        <p className="text-gray-500">Tu carrito está vacío</p>
      ) : (
        <ul>
          {carrito.map((p, i) => (
            <ItemCarrito key={i} producto={p} indice={i} eliminarDelCarrito={eliminarDelCarrito} />
          ))}
        </ul>
      )}
      <div className="mt-4 font-semibold">Total: ${total}</div>
      {carrito.length > 0 && (
        <button className="mt-3 w-full px-3 py-2 bg-green-600 text-white rounded">
          Finalizar compra
        </button>
      )}
    </div>
  );
}
