import { Button } from "./ui/button";
import { useState } from "react";

interface TelaInicialVNProps {
  onIniciar: () => void;
}

export function TelaInicialVN({ onIniciar }: TelaInicialVNProps) {
  const [mostrarCreditos, setMostrarCreditos] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-black flex flex-col items-center justify-center p-8">
      {/* Padrão de fundo decorativo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_theme(colors.purple.500/20),_transparent_50%),radial-gradient(circle_at_80%_20%,_theme(colors.blue.500/20),_transparent_50%)]" />
      
      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="text-8xl mb-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent drop-shadow-lg">
          ⚔️ AVENTURA ÉPICA ⚔️
        </h1>
        
        <p className="text-2xl text-purple-200 mb-16 drop-shadow-md">
          Uma jornada de escolhas e destinos
        </p>

        {!mostrarCreditos ? (
          <div className="space-y-6">
            <Button 
              onClick={onIniciar}
              className="w-64 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-4 text-xl rounded-xl shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              🚀 Iniciar
            </Button>
            
            <Button 
              onClick={() => setMostrarCreditos(true)}
              className="w-64 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-4 text-xl rounded-xl shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              📜 Créditos
            </Button>
          </div>
        ) : (
          <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-8 max-w-lg mx-auto">
            <h3 className="text-2xl text-yellow-400 mb-6">Créditos</h3>
            <div className="space-y-4 text-gray-300">
              <p><strong>Desenvolvido por:</strong> Figma Make</p>
              <p><strong>Gênero:</strong> Visual Novel RPG</p>
              <p><strong>Inspiração:</strong> Clássicos RPGs de escolhas</p>
              <p><strong>Música:</strong> Trilha sonora épica imaginária</p>
              <p><strong>Arte:</strong> Cenários fantásticos</p>
            </div>
            <Button 
              onClick={() => setMostrarCreditos(false)}
              className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2 rounded-lg"
            >
              ← Voltar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}