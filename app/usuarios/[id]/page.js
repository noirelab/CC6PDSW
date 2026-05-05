"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { usuariosMock } from "../../data";

export default function DetalhesUsuario() {
  const { id } = useParams();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    // busca o usuário no array mockado
    const userEncontrado = usuariosMock.find((u) => u.id === parseInt(id));
    setUsuario(userEncontrado);

    return () => {
      console.log(`Saindo da página de detalhes do usuário com ID: ${id}`);
    };
  }, [id]);
  if (!usuario) return <p>Carregando detalhes do usuário.....</p>;

  return (
    <div>
      <h1>Detalhes do Usuário</h1>
      <p><strong>ID:</strong> {usuario.id}</p>
      <p><strong>Nome:</strong> {usuario.nome}</p>
      <p><strong>Email:</strong> {usuario.email}</p>
    </div>
  );
}
