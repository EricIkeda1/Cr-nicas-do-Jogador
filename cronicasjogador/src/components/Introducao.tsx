import { Button } from "./ui/button";

interface IntroducaoProps {
  onContinuar: () => void;
}

export function Introducao({ onContinuar }: IntroducaoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center p-8">
      <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl mb-6 text-yellow-400">
            🌅 O Início da Jornada
          </h2>
        </div>
        
        <div className="space-y-6 text-lg text-gray-200 leading-relaxed">
          <p>
            Em uma terra distante, coberta por névoas místicas e segredos antigos, 
            você acorda em uma pequena aldeia nas montanhas. O sol nascente ilumina 
            as casas de pedra enquanto os aldeões começam suas atividades matinais.
          </p>
          
          <p>
            Você é um viajante sem memórias do passado, carregando apenas uma 
            espada simples e algumas moedas de ouro. O vento traz rumores de 
            perigos que rondam a região...
          </p>
          
          <p>
            Enquanto caminha pelas ruas de paralelepípedos, você sente que algo 
            importante está prestes a acontecer. Sua aventura começa agora!
          </p>
        </div>

        <div className="text-center mt-10">
          <Button 
            onClick={onContinuar}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            ➡️ Continuar
          </Button>
        </div>
      </div>
    </div>
  );
}