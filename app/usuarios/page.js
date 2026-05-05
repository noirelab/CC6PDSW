"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usuariosMock } from "../data";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    setUsuarios(usuariosMock);
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>
      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id} style={{ margin: "10px 0" }}>
            {usuario.nome} - <Link href={`/usuarios/${usuario.id}`}>Ver detalhes</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
