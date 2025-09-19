import { Button } from "./ui/button";

interface CaminhoDaVilaProps {
  onIrFloresta: () => void;
}

export function CaminhoDaVila({ onIrFloresta }: CaminhoDaVilaProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-800 via-green-800 to-teal-800 flex flex-col items-center justify-center p-8">
      <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl mb-4 text-green-400">
            🏘️ Caminho da Coragem
          </h2>
        </div>
        
        <div className="space-y-6 text-lg text-gray-200 leading-relaxed mb-8">
          <p>
            Sua decisão de ajudar a vila encheu o coração dos aldeões de esperança. 
            O ancião sorri e entrega a você um amuleto mágico que brilha com uma 
            luz suave e reconfortante.
          </p>
          
          <div className="bg-green-900/30 border-l-4 border-green-400 p-4 rounded">
            <p className="italic">
              <strong className="text-green-300">"Este amuleto foi forjado pelos primeiros guardiões desta terra,"</strong> 
              explica o ancião. <strong className="text-green-300">"Ele irá protegê-lo das trevas que habitam a floresta. 
              Mas lembre-se: a verdadeira força vem de um coração puro e determinado."</strong>
            </p>
          </div>
          
          <p>
            Os aldeões se reúnem para desejar boa sorte em sua missão. Crianças 
            acenam das janelas, enquanto os mais velhos fazem orações silenciosas. 
            O caminho para a Floresta Proibida se estende à sua frente.
          </p>
          
          <p>
            Você sente o peso da responsabilidade, mas também uma determinação 
            inabalável de proteger estas pessoas inocentes.
          </p>
        </div>

        <div className="text-center">
          <Button 
            onClick={onIrFloresta}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-8 py-4 text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🌲 Ir à Floresta Proibida
          </Button>
        </div>
      </div>
    </div>
  );
}