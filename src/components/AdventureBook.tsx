import { useState } from 'react';

interface AdventureBookProps {
  onBack: () => void;
}

export default function AdventureBook({ onBack }: AdventureBookProps) {
  const [currentPage, setCurrentPage] = useState(0);

  // Estrutura das Páginas do Livro (Inspirado em Up: Altas Aventuras)
  const pages = [
    {
      type: "cover",
      title: "Meu Livro de Aventuras",
      subtitle: "por Dalton",
      bgClass: "bg-[#8b4513] text-[#f4ebd0] border-8 border-[#5c4033]", // Capa imitando couro
    },
    {
      type: "content",
      title: "O Começo de Tudo",
      description: "Antes de você chegar, o mundo era um rascunho. Minhas aventuras eram solos, mas eu já me preparava para o que viria...",
      images: ["/assets/dalton_1.jpg", "/assets/dalton_2.jpg"], // Suas fotos sozinho
    },
    {
      type: "transition",
      title: "Coisas que quero viver",
      description: "Escrevi esta página sabendo que a vida real só ganha cor quando a gente divide os planos com quem ama. Vire a página...",
      bgClass: "bg-[#e6ccb2] border-4 border-dashed border-[#b85c38]",
    },
    {
      type: "content",
      title: "Nossa Própria Aventura 🎈",
      description: "E então, o 'Meu Livro' se transformou no 'Nosso Livro'. Cada segundo com você é minha aventura favorita.",
      images: ["/assets/casal_1.jpg", "/assets/casal_2.jpg"], // Fotos de vocês juntos
    }
  ];

  const nextPage = () => { 
    if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1); 
  };
  
  const prevPage = () => { 
    if (currentPage > 0) setCurrentPage(currentPage - 1); 
  };

  const page = pages[currentPage];

  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#fdf6e2] rounded-2xl shadow-2xl p-6 border-4 border-[#d4b996] relative">
      
      {/* Botão de Fechar / Voltar para a Vitrola */}
      <button onClick={onBack} className="absolute top-2 right-4 text-xs text-stone-500 underline z-10">
        Voltar à vitrola
      </button>

      {/* Renderização Condicional do Conteúdo da Página */}
      <div className="flex-1 flex flex-col justify-center items-center text-center mt-4">
        {page.type === "cover" ? (
          <div className={`w-full h-full flex flex-col justify-center items-center rounded-xl p-6 ${page.bgClass} shadow-inner`}>
            <div className="border-2 border-dashed border-[#f4ebd0] p-8 rounded-lg">
              <h2 className="text-3xl font-bold tracking-wider mb-2 font-serif">{page.title}</h2>
              <p className="text-lg italic opacity-80">{page.subtitle}</p>
              <div className="mt-8 text-4xl animate-pulse">🎈🏡</div>
            </div>
          </div>
        ) : page.type === "transition" ? (
          <div className={`w-full h-full flex flex-col justify-center items-center rounded-xl p-6 ${page.bgClass}`}>
            <h2 className="text-2xl font-bold text-[#5c4033] mb-4 uppercase tracking-widest">{page.title}</h2>
            <p className="text-[#7f5539] italic leading-relaxed text-sm max-w-xs">{page.description}</p>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <h3 className="text-xl font-bold text-[#5c4033] mb-2">{page.title}</h3>
            <p className="text-xs text-stone-600 mb-4 px-2 italic">"{page.description}"</p>
            
            {/* Grid de Fotos Estilo Polaroid / Scrapbook */}
            <div className="grid grid-cols-2 gap-4 w-full px-2">
              {page.images?.map((src, idx) => (
                <div key={idx} className="bg-white p-2 pb-6 shadow-md transform rotate-[-2deg] odd:rotate-[3deg] relative border border-stone-200">
                  {/* Fita adesiva simulada (estilo scrapbook do filme) */}
                  <div className="absolute -top-2 left-1/3 w-10 h-4 bg-yellow-100 opacity-70 transform rotate-12 border-b border-yellow-200"></div>
                  <img src={src} alt="Momento" className="w-full h-28 object-cover rounded-sm grayscale-[15%]" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Controles de Navegação (Rodapé do Livro) */}
      <div className="flex justify-between items-center mt-4 pt-2 border-t border-stone-300">
        <button 
          onClick={prevPage} 
          disabled={currentPage === 0}
          className={`text-sm font-bold text-[#7f5539] ${currentPage === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}
        >
          ⬅ Voltar
        </button>
        
        <span className="text-xs text-stone-500 font-sans">{currentPage + 1} / {pages.length}</span>
        
        <button 
          onClick={nextPage} 
          disabled={currentPage === pages.length - 1}
          className={`text-sm font-bold text-[#7f5539] ${currentPage === pages.length - 1 ? 'opacity-30 cursor-not-allowed' : ''}`}
        >
          Avançar ➡
        </button>
      </div>
    </div>
  );
}