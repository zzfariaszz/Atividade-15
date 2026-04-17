// App.jsx
// Renderiza vários CardProduto com dados diferentes
// usando um array de produtos (dados estáticos)

import styled from "@emotion/styled";
import CardProduto from "./components/CardProduto";

// ─────────────────────────────────────────────
// DADOS ESTÁTICOS
// Cada objeto representa um produto diferente
// ─────────────────────────────────────────────

const produtos = [
  {
    id: 1,
    nome: "Teclado Mecânico Switch Blue",
    preco: 349.9,
    emoji: "⌨️",
    corFundo: "#e7f1ff",
    estoque: "normal",
  },
  {
    id: 2,
    nome: "Headset Gamer 7.1 Surround",
    preco: 219.9,
    emoji: "🎧",
    corFundo: "#e1f5ee",
    estoque: "ultimo",
  },
  {
    id: 3,
    nome: "Webcam Full HD 1080p",
    preco: 189.9,
    emoji: "📷",
    corFundo: "#fff8e7",
    estoque: "normal",
  },
];

// ─────────────────────────────────────────────
// STYLED COMPONENTS DO APP
// ─────────────────────────────────────────────

const Pagina = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  background-color: #f5f5f5;
  padding: 40px 20px;
  font-family: "Segoe UI", sans-serif;
`;

const Titulo = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: #212529;
  letter-spacing: -0.5px;
`;

const GradeCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
`;

// ─────────────────────────────────────────────
// COMPONENTE
// ─────────────────────────────────────────────

function App() {
  return (
    <Pagina>
      <Titulo>🛒 Loja de Periféricos</Titulo>

      <GradeCards>
        {/* Cada produto do array vira um CardProduto */}
        {produtos.map((p) => (
          <CardProduto
            key={p.id}
            nome={p.nome}
            preco={p.preco}
            emoji={p.emoji}
            corFundo={p.corFundo}
            estoque={p.estoque}
          />
        ))}
      </GradeCards>
    </Pagina>
  );
}

export default App;