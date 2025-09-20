import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Opcao {
  texto: string;
  acao: () => void;
}

interface TelaDialogoVNProps {
  cenario: 'vila' | 'floresta' | 'estrada' | 'cidade';
  npcNome: string;
  npcAvatar: string;
  fala: string;
  opcoes?: Opcao[];
  onContinuar?: () => void;
}

const cenarios = {
  vila: "https://images.unsplash.com/photo-1719620130908-63ea56345922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHZpbGxhZ2UlMjBmYW50YXN5fGVufDF8fHx8MTc1ODMxNDg2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  floresta: "https://images.unsplash.com/photo-1680219189795-53bfddef28c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbXlzdGVyaW91cyUyMGZvcmVzdHxlbnwxfHx8fDE3NTgzMTQ4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  estrada: "https://images.unsplash.com/photo-1675949619810-e340cafc0ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBhdGglMjByb2FkfGVufDF8fHx8MTc1ODMxNDg2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cidade: "https://images.unsplash.com/photo-1562576650-27130b06c0ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWVkaWV2YWwlMjBjaXR5fGVufDF8fHx8MTc1ODMxNDg3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
};

export function TelaDialogoVN({ cenario, npcNome, npcAvatar, fala, opcoes, onContinuar }: TelaDialogoVNProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fundo do cenário */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={cenarios[cenario]}
          alt={`Cenário ${cenario}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Área superior (vazia para mostrar o cenário) */}
        <div className="flex-1 min-h-[60vh]" />

        {/* Caixa de diálogo na parte inferior */}
        <div className="bg-black/90 backdrop-blur-sm border-t-4 border-yellow-500">
          <div className="max-w-6xl mx-auto p-6">
            {/* Avatar e nome do NPC */}
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-3xl border-4 border-yellow-300 shadow-lg">
                  {npcAvatar}
                </div>
              </div>
              
              <div className="flex-1">
                <div className="bg-yellow-500 text-black px-4 py-2 rounded-lg inline-block mb-3">
                  <h3 className="text-lg font-bold">{npcNome}</h3>
                </div>
                
                <div className="bg-gray-800/90 rounded-lg p-4 text-white text-lg leading-relaxed">
                  {fala}
                </div>
              </div>
            </div>

            {/* Botões de escolha */}
            {opcoes && opcoes.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-4 justify-center">
                {opcoes.map((opcao, index) => (
                  <Button
                    key={index}
                    onClick={opcao.acao}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    {opcao.texto}
                  </Button>
                ))}
              </div>
            )}

            {/* Botão continuar (quando não há opções) */}
            {onContinuar && (!opcoes || opcoes.length === 0) && (
              <div className="mt-6 text-center">
                <Button
                  onClick={onContinuar}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-3 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  ➡️ Continuar
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}