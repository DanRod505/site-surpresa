import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import * as THREE from 'three';

interface VinylPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

// Componente para gerenciar a movimentação do jogador (Teclado WASD / Setas)
function PlayerControls() {
  const { camera } = useThree();
  const keys = useRef({ w: false, s: false, a: false, d: false });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
        keys.current[e.key.toLowerCase() as 'w' | 's' | 'a' | 'd'] = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (['w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
        keys.current[e.key.toLowerCase() as 'w' | 's' | 'a' | 'd'] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    const speed = 2.5 * delta;
    const direction = new THREE.Vector3();
    const frontVector = new THREE.Vector3();
    const sideVector = new THREE.Vector3();

    // Calcula movimento para frente/trás baseado para onde a câmera olha
    frontVector.set(0, 0, Number(keys.current.s) - Number(keys.current.w));
    // Calcula movimento lateral
    sideVector.set(Number(keys.current.d) - Number(keys.current.a), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(speed)
      .applyEuler(camera.rotation);

    // Mantém o jogador no chão (eixo Y fixo)
    camera.position.x += direction.x;
    camera.position.z += direction.z;

    // Limites do quarto para ela não fugir do mapa
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -1.8, 1.8);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -1.8, 1.8);
  });

  return null;
}

// O Quarto do Minecraft
function MinecraftRoom({ isPlaying, onTogglePlay, onOpenBook }: any) {
  const recordRef = useRef<THREE.Mesh>(null);
  const [isNearTable, setIsNearTable] = useState(false);
  const { camera } = useThree();

  useFrame(() => {
    if (recordRef.current && isPlaying) {
      recordRef.current.rotation.y += 0.05;
    }

    // Calcula se o jogador está perto da mesa (posição 0, 0) para interagir
    const distance = camera.position.distanceTo(new THREE.Vector3(0, camera.position.y, 0));
    setIsNearTable(distance < 1.5);
  });

  return (
    <group>
      {/* 1. CHÃO (Blocos de Carvalho do Minecraft) */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial color="#a16207" roughness={0.9} /> {/* Textura de madeira escura */}
      </mesh>

      {/* PAREDES (Blocos de Terracota Ciano/Azul) */}
      {/* Esquerda */}
      <mesh position={[-2, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial color="#1e3a8a" roughness={1} />
      </mesh>
      {/* Direita (Fundo) */}
      <mesh position={[0, 1.5, -2]}>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial color="#1e3a8a" roughness={1} />
      </mesh>

      {/* 2. DECORAÇÕES JUNTO ÀS PAREDES */}
      {/* Janela Quadrada de Vidro (Minecraft style) */}
      <mesh position={[0, 1.8, -1.99]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshStandardMaterial color="#93c5fd" opacity={0.6} transparent roughness={0.1} />
      </mesh>

      {/* Vasinho de Flor em Bloco no Canto */}
      <group position={[-1.6, 0.2, -1.6]}>
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.4, 0.3]} />
          <meshStandardMaterial color="#b45309" roughness={0.9} /> {/* Vaso de argila */}
        </mesh>
        {/* Haste/Flor Vermelha */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.3, 0.08]} />
          <meshStandardMaterial color="#16a34a" />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#dc2626" /> {/* Flor vermelha pixelada */}
        </mesh>
      </group>

      {/* Quadro de Pintura Pixelada na Parede */}
      <group position={[-1.99, 1.8, 0.5]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.02]} />
          <meshStandardMaterial color="#7c2d12" /> {/* Moldura de madeira */}
        </mesh>
        {/* Pixel Art do Balão de Up */}
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshStandardMaterial color="#ea580c" />
        </mesh>
      </group>


      {/* 3. A MESA DE ARTESANATO (Crafting Table Style) */}
      <group position={[0, 0, 0]}>
        {/* Pernas em blocos grossos */}
        <mesh castShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[1.2, 0.8, 1.2]} />
          <meshStandardMaterial color="#78350f" roughness={0.8} />
        </mesh>
        {/* Tampo da Mesa */}
        <mesh castShadow position={[0, 0.85, 0]}>
          <boxGeometry args={[1.4, 0.1, 1.4]} />
          <meshStandardMaterial color="#451a03" roughness={0.7} />
        </mesh>
      </group>


      {/* 4. INTERATIVOS EM CIMA DA MESA (Ativos apenas se o jogador estiver perto) */}
      {/* Toca-Discos (Jukebox) */}
      <group position={[-0.3, 0.95, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.12, 0.4]} />
          <meshStandardMaterial color="#9a3412" roughness={0.8} />
        </mesh>
        {/* O Vinil Quadriculado */}
        <mesh 
          ref={recordRef} 
          position={[0, 0.07, 0]} 
          onClick={() => isNearTable && onTogglePlay()}
        >
          <boxGeometry args={[0.3, 0.02, 0.3]} />
          <meshStandardMaterial color="#111111" roughness={0.5} />
          {/* Miolo Verde (Estilo o Disco 'Cat' do Minecraft) */}
          <mesh position={[0, 0.011, 0]}>
            <boxGeometry args={[0.08, 0.01, 0.08]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
        </mesh>
      </group>

      {/* Livro de Aventuras (Book on Table) */}
      <group position={[0.3, 0.92, 0.1]} rotation={[0, -0.2, 0]}>
        <mesh 
          castShadow 
          onClick={() => isNearTable && onOpenBook()}
        >
          <boxGeometry args={[0.35, 0.05, 0.45]} />
          <meshStandardMaterial color="#ca8a04" roughness={0.6} /> {/* Livro dourado */}
        </mesh>
        {/* Páginas brancas aparecendo na lateral do bloco */}
        <mesh position={[-0.01, 0, 0]}>
          <boxGeometry args={[0.33, 0.04, 0.43]} />
          <meshStandardMaterial color="#fef08a" />
        </mesh>
      </group>

      {/* UI Flutuante de Proximidade (In-Game Hint) */}
      {isNearTable && (
        <mesh position={[0, 1.4, 0]} rotation={[0, camera.rotation.y, 0]}>
          <planeGeometry args={[0.8, 0.2]} />
          <meshBasicMaterial color="#000000" opacity={0.6} transparent />
        </mesh>
      )}
    </group>
  );
}

export default function VinylPlayer({ isPlaying, onTogglePlay }: VinylPlayerProps) {
  const [isLocked, setIsLocked] = useState(false);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#020617] overflow-hidden select-none">
      
      {/* Canvas 3D */}
      <Canvas shadows camera={{ position: [0, 1.6, 1.8], fov: 60 }}>
        <ambientLight intensity={0.5} color="#e0f2fe" />
        <directionalLight 
          position={[2, 4, 1]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[512, 512]}
        />
        <pointLight position={[0, 2.2, 0]} intensity={1.0} color="#fef08a" castShadow />

        <MinecraftRoom 
          isPlaying={isPlaying} 
          onTogglePlay={onTogglePlay} 
          onOpenBook={() => {
            const btn = document.getElementById('open-book-trigger');
            if (btn) btn.click();
          }} 
        />

        <PlayerControls />
        
        {/* Trava a mira na tela para andar em primeira pessoa igual Minecraft */}
        <PointerLockControls onLock={() => setIsLocked(true)} onUnlock={() => setIsLocked(false)} />
      </Canvas>

      {/* Tela de Instrução Inicial (Clique para Jogar) */}
      {!isLocked && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-30 text-center p-4">
          <div className="border-4 border-zinc-600 bg-zinc-800 p-6 max-w-xs shadow-2xl">
            <h2 className="text-[#22c55e] font-mono font-bold text-lg mb-4 tracking-wider">MODO AVENTURA</h2>
            <p className="text-zinc-300 font-mono text-xs mb-6 leading-relaxed">
              Use as teclas <span className="text-amber-400 font-bold">W, A, S, D</span> para andar e o <span className="text-amber-400 font-bold">Mouse</span> para olhar ao redor.
            </p>
            <button className="w-full bg-[#16a34a] border-b-4 border-[#15803d] text-white font-mono py-2 text-sm font-bold active:border-b-0 active:mt-1 tracking-wider uppercase">
              Clique para Entrar 🕹️
            </button>
          </div>
        </div>
      )}

      {/* Mira central clássica (+ Crosshair) */}
      {isLocked && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 text-white/40 text-xl font-light font-mono">
          +
        </div>
      )}

      {/* Dica de interação na parte de baixo da tela */}
      {isLocked && (
        <div className="absolute bottom-8 w-full text-center pointer-events-none z-10">
          <p className="bg-black/50 text-amber-300 font-mono text-xs px-4 py-2 rounded inline-block tracking-wide">
            Chegue perto da mesa central e clique para interagir
          </p>
        </div>
      )}
    </div>
  );
}