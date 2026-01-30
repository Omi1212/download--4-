"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Envelope({ step, children }: { step: number, children: React.ReactNode }) {
  const isOpened = step > 0;

  return (
    // Contenedor principal que agrupa todas las partes del sobre
    <div className="absolute w-full h-full transition-transform duration-500">
      
      {/* Capa 1: Rectángulo rosa de fondo (la parte de atrás del sobre) */}
      <div className="absolute w-full h-full bg-primary rounded-lg shadow-xl z-0" />

      {/* Capa 2: La carta. Se posiciona entre el fondo y el frente. */}
      {/* Su z-index es 20 (definido en SurpriseMessage) */}
      {children}
      
      {/* Capa 3: El frente del sobre con el texto "De:" y "Para:". */}
      {/* Esta es la parte inferior del frente. Está por encima de la carta (z-30 > z-20) */}
      <div className="absolute w-full h-full bg-primary rounded-lg z-30">
        <div className="absolute inset-0 flex items-end justify-between px-6 pb-6">
          <div className="text-primary-foreground">
            <p className="text-sm">De:</p>
            <p className="font-handwriting text-3xl -mt-1">Omar</p>
          </div>
          <div className="text-right text-primary-foreground">
            <p className="text-sm">Para:</p>
            <p className="font-handwriting text-3xl -mt-1">El amor de mi vida</p>
          </div>
        </div>
      </div>
      
      {/* El pliegue en V de la parte trasera, para dar profundidad. Se queda detrás de la carta. */}
      <div 
        className="absolute top-0 left-0 w-full h-1/2 bg-primary z-10"
        style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }}
      />

      {/* Capa 4: La solapa triangular que se abre. */}
      <div 
        className={cn(
            "absolute top-0 left-0 w-full h-1/2 bg-secondary transition-transform duration-500 ease-out origin-top [transform-style:preserve-3d]",
            // Encima de todo cuando está cerrado (z-40). Detrás de la carta cuando se abre (z-10).
            isOpened ? "z-10" : "z-40" 
        )}
        style={{ 
          clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
          transform: isOpened ? 'rotateX(180deg)' : 'rotateX(0deg)',
         }}
      >
        {/* El reverso de la solapa (se ve al abrir) */}
        <div className="absolute inset-0 bg-primary [transform:rotateX(180deg)] [backface-visibility:hidden]" />
        
        {/* El frente de la solapa (con el corazón) */}
        <div className="absolute inset-0 bg-secondary [backface-visibility:hidden] flex justify-center items-end pb-2">
            <Heart className={cn(
                "w-10 h-10 sm:w-14 sm:h-14 text-accent/80 fill-accent drop-shadow-lg transition-opacity duration-300",
                isOpened ? "opacity-0" : "opacity-100 animate-heart-beat"
            )} style={{ animationDuration: '2.5s' }}/>
        </div>
      </div>
    </div>
  );
}
