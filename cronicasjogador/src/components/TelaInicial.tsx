import { Button } from "./ui/button";

interface TelaInicialProps {
  onIniciarAventura: () => void;
}

export function TelaInicial({ onIniciarAventura }: TelaInicialProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-black flex flex-col items-center justify-center p-8">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl mb-8 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          ⚔️ Mini RPG ⚔️
        </h1>
        
        <div className="mb-12 space-y-4">
          <p className="text-xl text-purple-200">
            Bem-vindo à sua aventura épica!
          </p>
          <p className="text-lg text-purple-300">
            Suas escolhas determinarão seu destino...
          </p>
        </div>

        <Button 
          onClick={onIniciarAventura}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-4 text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          🚀 Iniciar Aventura
        </Button>
      </div>
    </div>
  );
}