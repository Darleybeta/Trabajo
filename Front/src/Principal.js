import React, { useEffect, useState } from "react";
import axios from "axios";
import ListaProductos from "./componentes/ListaProductos";
import Carrito from "./componentes/Carrito";
import { productosDemo } from "./datos/productosDemo";
import "./Css/App.css"

export default function Principal() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/productos")
      .then(res => {
        setProductos(res.data);
      })
      .catch(err => {
        console.error("No se pudo conectar al backend, cargando demo:", err.message);
        setProductos(productosDemo);
      });
  }, []);

  const agregarAlCarrito = producto => setCarrito(c => [...c, producto]);
  const eliminarDelCarrito = indice => setCarrito(c => c.filter((_, i) => i !== indice));
  const total = carrito.reduce((acc, p) => acc + Number(p.precio), 0);

  return (
    <div className="container" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <ListaProductos productos={productos} agregarAlCarrito={agregarAlCarrito} />
      <Carrito carrito={carrito} eliminarDelCarrito={eliminarDelCarrito} total={total} />
    </div>
  );
}
