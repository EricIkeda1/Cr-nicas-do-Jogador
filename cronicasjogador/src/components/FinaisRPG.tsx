import { Button } from "./ui/button";

interface FinaisRPGProps {
  final: 'heroico' | 'tragico' | 'neutro';
  onReiniciar: () => void;
}

export function FinaisRPG({ final, onReiniciar }: FinaisRPGProps) {
  const finais = {
    heroico: {
      titulo: "🏆 Final Heróico",
      cor: "from-yellow-600 via-amber-500 to-orange-500",
      bgCor: "from-yellow-900 via-amber-900 to-orange-900",
      historia: [
        "Com o amuleto mágico brilhando intensamente, você adentra a Floresta Proibida. As sombras recuam diante de sua luz, e as criaturas malignas fogem de seu caminho.",
        "No coração da floresta, você encontra a fonte da escuridão: um antigo cristal corrompido que pulsa com energia sombria. Usando toda sua coragem e determinação, você consegue purificar o cristal.",
        "A luz dourada se espalha pela floresta, banindo as trevas para sempre. As árvores voltam a florescer, os pássaros retornam, e a paz é restaurada.",
        "Você retorna à aldeia como um herói verdadeiro. Os aldeões celebram sua vitória com uma grande festa, e sua fama se espalha por toda a terra. O ancião proclama você como o novo Guardião da Luz."
      ],
      final: "Parabéns! Você salvou a vila e se tornou uma lenda!"
    },
    tragico: {
      titulo: "💀 Final Trágico",
      cor: "from-red-600 via-red-500 to-red-400",
      bgCor: "from-red-900 via-red-800 to-gray-900",
      historia: [
        "As montanhas geladas se mostram mais perigosas do que você imaginava. Nevascas violentas e criaturas selvagens testam seus limites a cada passo.",
        "Em busca de abrigo, você descobre uma caverna misteriosa decorada com runas antigas. Ignorando os sinais de perigo, você decide explorar mais profundamente.",
        "No fundo da caverna, você encontra um tesouro brilhante guardado por armadilhas ancestrais. Sua ganância supera a cautela, e você tenta pegar o tesouro.",
        "As armadilhas são ativadas instantaneamente. Rochas desabam, bloqueando a saída, e você fica preso para sempre nas profundezas da montanha. Seu último pensamento é de arrependimento por não ter ajudado a vila."
      ],
      final: "Sua ganância foi sua perdição. A aventura termina aqui..."
    },
    neutro: {
      titulo: "⚖️ Final Neutro",
      cor: "from-purple-600 via-indigo-500 to-blue-500",
      bgCor: "from-purple-900 via-indigo-900 to-blue-900",
      historia: [
        "A cidade grande se revela um centro próspero de comércio e oportunidades. Mercadores de todas as partes do mundo se reúnem aqui para negociar.",
        "Você usa suas habilidades e inteligência para estabelecer um pequeno negócio. Com o tempo, aprende a arte da negociação e constrói uma rede de contatos.",
        "Anos passam, e você se torna um mercador respeitado e próspero. Suas viagens o levam a lugares distantes, e você acumula tanto riqueza quanto conhecimento.",
        "Embora você nunca tenha se tornado um herói lendário, construiu uma vida confortável e significativa. Às vezes, você se pergunta sobre a vila que deixou para trás, mas não se arrepende de sua escolha."
      ],
      final: "Você encontrou um caminho equilibrado na vida. Nem herói, nem vilão, apenas um comerciante próspero."
    }
  };

  const finalAtual = finais[final];

  return (
    <div className={`min-h-screen bg-gradient-to-b ${finalAtual.bgCor} flex flex-col items-center justify-center p-8`}>
      <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className={`text-5xl mb-6 bg-gradient-to-r ${finalAtual.cor} bg-clip-text text-transparent`}>
            {finalAtual.titulo}
          </h2>
        </div>
        
        <div className="space-y-6 text-lg text-gray-200 leading-relaxed mb-8">
          {finalAtual.historia.map((paragrafo, index) => (
            <p key={index}>{paragrafo}</p>
          ))}
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-700 border border-gray-600 rounded-xl p-6 mb-8">
          <p className="text-xl text-center text-yellow-300">
            {finalAtual.final}
          </p>
        </div>

        <div className="text-center space-y-4">
          <Button 
            onClick={onReiniciar}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-xl rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            🔄 Jogar Novamente
          </Button>
          
          <p className="text-gray-400 text-sm">
            Suas escolhas moldam seu destino. Experimente diferentes caminhos!
          </p>
        </div>
      </div>
    </div>
  );
}