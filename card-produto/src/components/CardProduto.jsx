// CardProduto.jsx
// Componente com useState interno, badge de estoque,
// animação de hover e estilização dinâmica via Emotion

import { useState } from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

// ─────────────────────────────────────────────
// ANIMAÇÕES
// ─────────────────────────────────────────────

// Animação de "pulso" quando o botão é clicado
const pulsar = keyframes`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.04); }
  100% { transform: scale(1); }
`;

// ─────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────

const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: 220px;
  border-radius: 12px;
  background-color: #ffffff;
  border: 1px solid #e9ecef;
  overflow: hidden;
  font-family: "Segoe UI", sans-serif;

  /* Transição suave no hover para dar sensação de elevação */
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
`;

// Área de imagem/ícone do produto — recebe prop "cor" para o fundo
const AreaImagem = styled.div`
  width: 100%;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;

  /* Cor de fundo dinâmica via prop */
  background-color: ${({ cor }) => cor || "#f8f9fa"};
`;

const Corpo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
`;

// Badge de estoque — cor muda pela prop "tipo"
// "estoque" = verde claro | "ultimo" = laranja claro
const Badge = styled.span`
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  width: fit-content;
  letter-spacing: 0.3px;

  background-color: ${({ tipo }) =>
    tipo === "ultimo" ? "#fff3cd" : "#d1e7dd"};

  color: ${({ tipo }) =>
    tipo === "ultimo" ? "#7a4f00" : "#0a5c36"};
`;

const NomeProduto = styled.h2`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: #212529;
  line-height: 1.4;
`;

const Preco = styled.p`
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f5132;
`;

const Divisor = styled.hr`
  border: none;
  border-top: 1px solid #e9ecef;
  margin: 4px 0;
`;

// Botão com 3 estados visuais via props:
// adicionado=false → cinza
// adicionado=true  → verde
// animando=true    → executa o pulso
const BotaoCarrinho = styled.button`
  padding: 10px 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  color: #ffffff;
  width: 100%;

  /* Cor dinâmica pela prop "adicionado" */
  background-color: ${({ adicionado }) =>
    adicionado ? "#198754" : "#6c757d"};

  transition: background-color 0.3s ease, opacity 0.2s;

  /* Animação só quando "animando" for true */
  animation: ${({ animando }) =>
    animando ? `${pulsar} 0.3s ease` : "none"};

  &:hover {
    opacity: 0.88;
  }

  &:active {
    transform: scale(0.97);
  }
`;

// ─────────────────────────────────────────────
// COMPONENTE
// ─────────────────────────────────────────────

function CardProduto({ nome, preco, emoji, corFundo, estoque }) {
  // Estado interno: controla se o produto foi adicionado
  const [adicionado, setAdicionado] = useState(false);

  // Estado para disparar a animação de pulso
  const [animando, setAnimando] = useState(false);

  function handleClick() {
    setAdicionado((prev) => !prev);

    // Dispara animação e reseta após 300ms
    setAnimando(true);
    setTimeout(() => setAnimando(false), 300);
  }

  return (
    <Card>
      {/* Área visual do produto */}
      <AreaImagem cor={corFundo}>{emoji}</AreaImagem>

      <Corpo>
        {/* Badge dinâmico: "Últimas unidades" ou "Em estoque" */}
        <Badge tipo={estoque === "ultimo" ? "ultimo" : "estoque"}>
          {estoque === "ultimo" ? "Últimas unidades" : "Em estoque"}
        </Badge>

        <NomeProduto>{nome}</NomeProduto>
        <Preco>R$ {preco.toFixed(2).replace(".", ",")}</Preco>

        <Divisor />

        {/* Botão que gerencia seu próprio estado */}
        <BotaoCarrinho
          adicionado={adicionado}
          animando={animando}
          onClick={handleClick}
        >
          {adicionado ? "✓ Adicionado" : "Adicionar ao carrinho"}
        </BotaoCarrinho>
      </Corpo>
    </Card>
  );
}

export default CardProduto;