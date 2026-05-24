import { useState, useRef } from 'react';
import VinylPlayer from './components/VinylPlayer';
import AdventureBook from './components/AdventureBook';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBook, setShowBook] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Áudio pendente de interação:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="w-screen h-screen bg-[#0d1317] overflow-hidden relative">
      {/* Elemento de Áudio Oculto (Música Tema de Up) */}
      <audio 
        ref={audioRef} 
        src="/assets/up_theme.mp3" 
        loop 
      />

      {!showBook ? (
        <>
          {/* O componente de Vinil gerencia o visual de tela cheia e o texto flutuante */}
          <VinylPlayer isPlaying={isPlaying} onTogglePlay={togglePlay} />

          {/* Botão invisível usado como gatilho interno pelo VinylPlayer para abrir o livro */}
          {isPlaying && (
            <button
              id="open-book-trigger"
              onClick={() => setShowBook(true)}
              className="hidden"
            >
              Abrir o Livro de Aventuras
            </button>
          )}
        </>
      ) : (
        /* Tela do Livro de Aventuras (Estilo Scrapbook Tradicional) */
        <div className="w-full h-full flex items-center justify-center p-4 bg-[#f4ebd0] animate-fade-in">
          <div className="w-full max-w-md h-[85vh]">
            <AdventureBook onBack={() => setShowBook(false)} />
          </div>
        </div>
      )}
    </div>
  );
}