import { useState } from 'react';
import { TelaInicial } from './components/TelaInicial';
import { Introducao } from './components/Introducao';
import { PrimeiroDialogo } from './components/PrimeiroDialogo';
import { CaminhoDaVila } from './components/CaminhoDaVila';
import { CaminhoSolitario } from './components/CaminhoSolitario';
import { FinaisRPG } from './components/FinaisRPG';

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
          <TelaInicial 
            onIniciarAventura={() => handleNavegacao('introducao')} 
          />
        );
      
      case 'introducao':
        return (
          <Introducao 
            onContinuar={() => handleNavegacao('primeiro-dialogo')} 
          />
        );
      
      case 'primeiro-dialogo':
        return (
          <PrimeiroDialogo 
            onAjudarVila={() => handleNavegacao('caminho-vila')}
            onSeguirSozinho={() => handleNavegacao('caminho-solitario')}
          />
        );
      
      case 'caminho-vila':
        return (
          <CaminhoDaVila 
            onIrFloresta={() => handleNavegacao('final-heroico')} 
          />
        );
      
      case 'caminho-solitario':
        return (
          <CaminhoSolitario 
            onExplorarMontanhas={() => handleNavegacao('final-tragico')}
            onExplorarCidade={() => handleNavegacao('final-neutro')}
          />
        );
      
      case 'final-heroico':
        return (
          <FinaisRPG 
            final="heroico" 
            onReiniciar={handleReiniciar} 
          />
        );
      
      case 'final-tragico':
        return (
          <FinaisRPG 
            final="tragico" 
            onReiniciar={handleReiniciar} 
          />
        );
      
      case 'final-neutro':
        return (
          <FinaisRPG 
            final="neutro" 
            onReiniciar={handleReiniciar} 
          />
        );
      
      default:
        return (
          <TelaInicial 
            onIniciarAventura={() => handleNavegacao('introducao')} 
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