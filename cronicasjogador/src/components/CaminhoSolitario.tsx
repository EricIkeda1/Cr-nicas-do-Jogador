import { Button } from "./ui/button";

interface CaminhoSolitarioProps {
  onExplorarMontanhas: () => void;
  onExplorarCidade: () => void;
}

export function CaminhoSolitario({ onExplorarMontanhas, onExplorarCidade }: CaminhoSolitarioProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-800 via-slate-800 to-zinc-800 flex flex-col items-center justify-center p-8">
      <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl mb-4 text-slate-400">
            🎒 Caminho Solitário
          </h2>
        </div>
        
        <div className="space-y-6 text-lg text-gray-200 leading-relaxed mb-8">
          <p>
            Você decide seguir seu próprio caminho, deixando a aldeia para trás. 
            O ancião observa sua partida com uma expressão melancólica, mas não 
            tenta detê-lo.
          </p>
          
          <p>
            Enquanto caminha pelas estradas empoeiradas, você reflete sobre sua 
            escolha. A liberdade é sedutora, mas também traz consigo a incerteza 
            do desconhecido.
          </p>
          
          <p>
            Após algumas horas de caminhada, você chega a uma encruzilhada. 
            À sua esquerda, um caminho rochoso serpenteia em direção às montanhas 
            cobertas de neve. À sua direita, uma estrada pavimentada leva a uma 
            cidade distante cujas torres se erguem no horizonte.
          </p>
          
          <p>
            Ambos os caminhos prometem aventuras diferentes. Qual direção 
            seu coração escolherá?
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            onClick={onExplorarMontanhas}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-8 py-4 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🏔️ Explorar as Montanhas
          </Button>
          
          <Button 
            onClick={onExplorarCidade}
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🏛️ Explorar a Cidade
          </Button>
        </div>
      </div>
    </div>
  );
}