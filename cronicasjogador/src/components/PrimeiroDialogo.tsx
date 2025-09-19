import { Button } from "./ui/button";

interface PrimeiroDialogoProps {
  onAjudarVila: () => void;
  onSeguirSozinho: () => void;
}

export function PrimeiroDialogo({ onAjudarVila, onSeguirSozinho }: PrimeiroDialogoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-teal-900 to-blue-900 flex flex-col items-center justify-center p-8">
      <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl mb-4 text-emerald-400">
            🧙‍♂️ O Ancião Sábio
          </h2>
        </div>
        
        <div className="space-y-6 text-lg text-gray-200 leading-relaxed mb-8">
          <p>
            Na praça central da aldeia, você encontra um ancião de barbas longas e 
            olhos profundos como o oceano. Ele se aproxima, apoiado em um cajado 
            ornamentado com runas brilhantes.
          </p>
          
          <div className="bg-emerald-900/30 border-l-4 border-emerald-400 p-4 rounded">
            <p className="italic">
              <strong className="text-emerald-300">"Jovem viajante,"</strong> diz o ancião com voz suave mas firme, 
              <strong className="text-emerald-300">"nossa aldeia está em perigo. Criaturas sombrias emergiram da 
              Floresta Proibida e ameaçam nosso lar. Você parece ter o coração de um herói... 
              mas a escolha é sua."</strong>
            </p>
          </div>
          
          <p>
            O ancião aguarda sua resposta, enquanto outros aldeões se aproximam 
            com expressões de esperança e medo nos olhos.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            onClick={onAjudarVila}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🛡️ Ajudar a Vila
          </Button>
          
          <Button 
            onClick={onSeguirSozinho}
            className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-8 py-4 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🥾 Seguir Sozinho
          </Button>
        </div>
      </div>
    </div>
  );
}