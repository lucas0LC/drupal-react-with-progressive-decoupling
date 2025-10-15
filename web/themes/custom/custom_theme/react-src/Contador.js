import React, { useState } from 'react';

// O componente recebe "props" do Drupal através dos atributos data-*
export default function Contador({ valorInicial = 0 }) {
  const [contagem, setContagem] = useState(valorInicial);

  return (
    <div className="contador-react">
      <p>Contagem atual: <strong>{contagem}</strong></p>
      <button onClick={() => setContagem(contagem + 1)}>Incrementar +</button>
      <button onClick={() => setContagem(contagem - 1)}>Decrementar -</button>
      <p><small>Este componente foi renderizado pelo React!</small></p>
    </div>
  );
}