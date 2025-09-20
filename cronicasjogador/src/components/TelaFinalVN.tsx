import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TelaFinalVNProps {
  tipo: 'heroico' | 'tragico' | 'neutro';
  onRecomecar: () => void;
}

const finais = {
  heroico: {
    titulo: "🏆 Final Heróico",
    fundo: "https://images.unsplash.com/photo-1640251314219-be6eb294446b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYWdlJTIwY2VsZWJyYXRpb24lMjBmZXN0aXZhbHxlbnwxfHx8fDE3NTgzMTQ4NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cor: "from-yellow-400 to-orange-500",
    texto: [
      "Com coragem e determinação, você enfrentou as trevas da Floresta Proibida e emergiu vitorioso!",
      "A vila foi salva, e você se tornou uma lenda que será contada por gerações.",
      "O ancião sorri orgulhoso enquanto os aldeões celebram sua vitória com uma grande festa.",
      "Você provou que um verdadeiro herói nasce não da força, mas da vontade de proteger os outros."
    ],
    mensagem: "Parabéns! Você se tornou um herói lendário!"
  },
  tragico: {
    titulo: "💀 Final Trágico",
    fundo: "https://images.unsplash.com/photo-1680219189795-53bfddef28c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbXlzdGVyaW91cyUyMGZvcmVzdHxlbnwxfHx8fDE3NTgzMTQ4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cor: "from-red-500 to-red-700",
    texto: [
      "Sua jornada solitária pelas montanhas geladas chegou a um fim inesperado...",
      "A ganância por tesouros antigos selou seu destino nas profundezas da caverna.",
      "As armadilhas ancestrais foram implacáveis, e você se tornou mais uma vítima da montanha.",
      "Sua história serve como um lembrete de que nem toda aventura tem um final feliz."
    ],
    mensagem: "Às vezes, a ambição pode ser nossa perdição..."
  },
  neutro: {
    titulo: "⚖️ Final Neutro",
    fundo: "https://images.unsplash.com/photo-1562576650-27130b06c0ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWVkaWV2YWwlMjBjaXR5fGVufDF8fHx8MTc1ODMxNDg3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    cor: "from-purple-500 to-blue-500",
    texto: [
      "Você escolheu o caminho do comércio e prosperou na grande cidade.",
      "Com inteligência e dedicação, construiu um império mercantil respeitado.",
      "Suas viagens levaram riqueza e conhecimento a muitas terras distantes.",
      "Embora não seja uma lenda heróica, você encontrou seu próprio tipo de sucesso."
    ],
    mensagem: "A sabedoria está em encontrar seu próprio caminho na vida."
  }
};

export function TelaFinalVN({ tipo, onRecomecar }: TelaFinalVNProps) {
  const final = finais[tipo];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fundo do cenário */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={final.fundo}
          alt={`Final ${tipo}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-8">
        <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto border border-white/20">
          {/* Título do final */}
          <div className="text-center mb-8">
            <h1 className={`text-6xl mb-6 bg-gradient-to-r ${final.cor} bg-clip-text text-transparent drop-shadow-lg`}>
              {final.titulo}
            </h1>
          </div>

          {/* História do final */}
          <div className="space-y-6 text-lg text-gray-200 leading-relaxed mb-8">
            {final.texto.map((paragrafo, index) => (
              <p key={index} className="text-center">
                {paragrafo}
              </p>
            ))}
          </div>

          {/* Mensagem final */}
          <div className={`bg-gradient-to-r ${final.cor} text-white rounded-xl p-6 mb-8 text-center`}>
            <p className="text-xl">
              {final.mensagem}
            </p>
          </div>

          {/* Botão recomeçar */}
          <div className="text-center">
            <Button 
              onClick={onRecomecar}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-12 py-4 text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🔄 Recomeçar
            </Button>
            
            <p className="text-gray-400 text-sm mt-4">
              Experimente diferentes escolhas para descobrir todos os finais!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}