import { useState } from 'react';
import { TelaInicialVN } from './components/TelaInicialVN';
import { TelaDialogoVN } from './components/TelaDialogoVN';
import { TelaFinalVN } from './components/TelaFinalVN';

type TelaAtual = 
  | 'inicial' 
  | 'introducao' 
  | 'primeiro-dialogo' 
  | 'caminho-vila' 
  | 'caminho-solitario' 
  | 'final-heroico' 
  | 'final-tragico' 
  | 'final-neutro';

export default function App() {
  const [telaAtual, setTelaAtual] = useState<TelaAtual>('inicial');

  const handleNavegacao = (proximaTela: TelaAtual) => {
    setTelaAtual(proximaTela);
  };

  const handleReiniciar = () => {
    setTelaAtual('inicial');
  };

  const renderizarTela = () => {
    switch (telaAtual) {
      case 'inicial':
        return (
          <TelaInicialVN 
            onIniciar={() => handleNavegacao('introducao')} 
          />
        );
      
      case 'introducao':
        return (
          <TelaDialogoVN 
            cenario="vila"
            npcNome="Narrador"
            npcAvatar="📖"
            fala="Em uma terra distante, coberta por névoas místicas e segredos antigos, você acorda em uma pequena aldeia nas montanhas. O sol nascente ilumina as casas de pedra enquanto os aldeões começam suas atividades matinais. Você é um viajante sem memórias do passado, carregando apenas uma espada simples e algumas moedas de ouro..."
            onContinuar={() => handleNavegacao('primeiro-dialogo')}
          />
        );
      
      case 'primeiro-dialogo':
        return (
          <TelaDialogoVN 
            cenario="vila"
            npcNome="Ancião Sábio"
            npcAvatar="🧙‍♂️"
            fala="Jovem viajante, nossa aldeia está em perigo. Criaturas sombrias emergiram da Floresta Proibida e ameaçam nosso lar. Você parece ter o coração de um herói... mas a escolha é sua. Irá nos ajudar ou seguirá seu próprio caminho?"
            opcoes={[
              {
                texto: "🛡️ Ajudar a Vila",
                acao: () => handleNavegacao('caminho-vila')
              },
              {
                texto: "🥾 Seguir Sozinho", 
                acao: () => handleNavegacao('caminho-solitario')
              }
            ]}
          />
        );
      
      case 'caminho-vila':
        return (
          <TelaDialogoVN 
            cenario="vila"
            npcNome="Ancião Sábio"
            npcAvatar="🧙‍♂️"
            fala="Sua decisão de ajudar a vila encheu nossos corações de esperança! Este amuleto mágico foi forjado pelos primeiros guardiões desta terra. Ele irá protegê-lo das trevas que habitam a floresta. Lembre-se: a verdadeira força vem de um coração puro e determinado."
            opcoes={[
              {
                texto: "🌲 Ir à Floresta Proibida",
                acao: () => handleNavegacao('final-heroico')
              }
            ]}
          />
        );
      
      case 'caminho-solitario':
        return (
          <TelaDialogoVN 
            cenario="estrada"
            npcNome="Narrador"
            npcAvatar="📖"
            fala="Você decide seguir seu próprio caminho, deixando a aldeia para trás. Após algumas horas de caminhada, você chega a uma encruzilhada. À sua esquerda, um caminho rochoso serpenteia em direção às montanhas cobertas de neve. À sua direita, uma estrada pavimentada leva a uma cidade distante. Qual direção seu coração escolherá?"
            opcoes={[
              {
                texto: "🏔️ Explorar as Montanhas",
                acao: () => handleNavegacao('final-tragico')
              },
              {
                texto: "🏛️ Explorar a Cidade",
                acao: () => handleNavegacao('final-neutro')
              }
            ]}
          />
        );
      
      case 'final-heroico':
        return (
          <TelaFinalVN 
            tipo="heroico" 
            onRecomecar={handleReiniciar} 
          />
        );
      
      case 'final-tragico':
        return (
          <TelaFinalVN 
            tipo="tragico" 
            onRecomecar={handleReiniciar} 
          />
        );
      
      case 'final-neutro':
        return (
          <TelaFinalVN 
            tipo="neutro" 
            onRecomecar={handleReiniciar} 
          />
        );
      
      default:
        return (
          <TelaInicialVN 
            onIniciar={() => handleNavegacao('introducao')} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      {renderizarTela()}
    </div>
  );
}