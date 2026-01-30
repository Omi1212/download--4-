import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Ticket } from "lucide-react";


const PageContent = ({ page, children }: { page: number, children?: React.ReactNode }) => {
    // Page 1: Title
    if (page === 1) {
        return (
            <Card className="w-full h-full mx-auto bg-card rounded-lg flex flex-col items-center justify-center text-center p-4 sm:p-6 border-2 border-primary shadow-none relative">
                <CardHeader className="p-2">
                    <CardTitle className="font-handwriting text-5xl sm:text-7xl font-bold text-foreground">Will You Be My</CardTitle>
                    <CardTitle className="font-handwriting text-6xl sm:text-8xl font-bold text-primary -mt-4">Valentine?</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                    <p className="text-xs sm:text-sm text-muted-foreground italic mt-2 sm:mt-4">para la persona más especial en mi corazón</p>
                    <p className="font-handwriting text-2xl sm:text-3xl text-foreground/80 mt-1">Yariela 💗</p>
                </CardContent>
                {children}
            </Card>
        );
    }
    
    // Page 2: Reasons
    if (page === 2) {
        const Reason = ({ number, text }: { number: string, text: string }) => (
            <div className="flex items-start gap-3 my-2">
                <span className="font-handwriting text-primary font-bold text-lg">{number}</span>
                <p className="text-xs sm:text-sm text-muted-foreground italic">{text}</p>
            </div>
        );

        return (
            <Card className="w-full h-full mx-auto bg-card rounded-lg flex flex-col p-4 sm:p-6 border-2 border-primary shadow-none relative">
                <CardHeader className="p-2 pb-2 text-center">
                    <CardTitle className="font-handwriting text-2xl sm:text-3xl font-bold text-foreground">Razones para decir que sí</CardTitle>
                </CardHeader>
                <CardContent className="pt-2 flex-grow flex flex-col justify-center">
                    <Reason number="1" text="Te espera muchísimo amor y besitos." />
                    <Reason number="2" text="Me vas a ver rojito, me aceleras el corazón." />
                    <Reason number="3" text="Planeo enamorarte mucho más, mi princesa." />
                </CardContent>
                {children}
            </Card>
        );
    }

    // Page 3: Poetic message
    if (page === 3) {
        return (
            <Card className="w-full h-full mx-auto bg-card rounded-lg flex flex-col items-center justify-center text-center p-4 sm:p-6 border-2 border-primary shadow-none relative">
                <CardContent className="p-2 flex flex-col items-center justify-center space-y-4">
                    <p className="text-sm sm:text-base text-muted-foreground italic px-4">
                        "Cada momento a tu lado es un regalo. Eres la melodía que alegra mis días y la razón por la que mi corazón late más fuerte."
                    </p>
                    <p className="font-handwriting text-2xl sm:text-3xl text-foreground/90">
                        Quiero seguir coleccionando recuerdos contigo.
                    </p>
                </CardContent>
                {children}
            </Card>
        );
    }
    
    // Page 4: Coupons
    if (page === 4) {
        const Coupon = ({ text }: { text: string }) => (
            <div className="relative flex items-center justify-center bg-transparent border-2 border-dashed border-destructive/80 rounded-lg p-3 sm:p-4 w-full max-w-xs mx-auto my-2 text-destructive">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 bg-card rounded-full border-2 border-dashed border-destructive/80 border-l-transparent"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-6 h-6 bg-card rounded-full border-2 border-dashed border-destructive/80 border-r-transparent"></div>
                <div className="text-center">
                    <p className="text-xs uppercase font-semibold">Cupón para:</p>
                    <p className="font-handwriting text-xl sm:text-2xl font-bold">{text}</p>
                </div>
                <Ticket className="absolute top-2 right-2 w-4 h-4 opacity-50"/>
            </div>
        );
        return (
            <Card className="w-full h-full mx-auto bg-card rounded-lg flex flex-col items-center justify-center text-center p-4 sm:p-6 border-2 border-primary shadow-none relative">
                <Coupon text="Besos Ilimitados" />
                <Coupon text="Cita Romántica" />
                {children}
            </Card>
        );
    }
    
    // Page 5: Final Question
    if (page === 5) {
        return (
            <Card className="w-full h-full mx-auto bg-card rounded-lg flex flex-col items-center justify-center text-center p-4 sm:p-6 border-2 border-primary shadow-none relative">
                <CardHeader className="p-2">
                  <CardTitle className="font-handwriting text-4xl sm:text-5xl font-bold text-foreground">¿Quieres ser mi</CardTitle>
                  <CardTitle className="font-handwriting text-6xl sm:text-7xl font-bold text-destructive -mt-2">San Valentín?</CardTitle>
                </CardHeader>
                {children}
            </Card>
        );
    }
    
    return <Card>{children}</Card>;
}

const UnfoldingSegment = ({ children, isUnfolded }: { children: React.ReactNode, isUnfolded: boolean }) => {
    return (
        <div
            className={cn(
                "absolute top-full left-0 w-full h-full origin-top transition-transform duration-1000 ease-in-out",
                 !isUnfolded && "invisible"
            )}
            style={{
                transformStyle: 'preserve-3d',
                transform: isUnfolded ? 'rotateX(0deg)' : 'rotateX(180deg)',
            }}
        >
            {/* Wrapper to preserve 3D context for children */}
            <div className="absolute w-full h-full" style={{transformStyle: 'preserve-3d'}}>
                {/* Front face of the unfolding paper (the content of the new page) */}
                <div className="absolute w-full h-full [backface-visibility:hidden]">
                  {children}
                </div>

                {/* Back face of the unfolding paper (the blank back of the previous page) */}
                <div 
                    className="absolute w-full h-full bg-card [backface-visibility:hidden] [transform:rotateX(180deg)]"
                >
                </div>
            </div>
        </div>
    );
};


export default function SurpriseMessage({ step, unfoldStep }: { step: number, unfoldStep: number }) {
  const getCardTransform = () => {
    switch (step) {
      case 0: // closed
        return "translate-y-0 scale-95";
      case 1: // peeking
        return "transform -translate-y-[30%] scale-100";
      case 2: // fully opened (up)
        return "transform -translate-y-[105%] scale-[1.05]";
      case 3: // resting on top, stays in place as it unfolds
        return `transform -translate-y-[55%] scale-[1.05]`;
      default:
        return "translate-y-0 scale-95";
    }
  };

  return (
    <div className={cn(
      "absolute top-1 left-0 w-full h-full transition-transform duration-700 ease-in-out",
      getCardTransform(),
      step === 3 ? "z-50" : "z-20",
      "perspective-[2000px]"
    )}>
      <div className="relative w-full h-full mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        
        {/* Page 1 is the base, and it contains the segment for page 2, and so on. */}
        <div className="absolute w-full h-full">
          <PageContent page={1}>
              <UnfoldingSegment isUnfolded={unfoldStep >= 1}>
                  <PageContent page={2}>
                      <UnfoldingSegment isUnfolded={unfoldStep >= 2}>
                          <PageContent page={3}>
                              <UnfoldingSegment isUnfolded={unfoldStep >= 3}>
                                  <PageContent page={4}>
                                    <UnfoldingSegment isUnfolded={unfoldStep >= 4}>
                                        <PageContent page={5} />
                                    </UnfoldingSegment>
                                  </PageContent>
                              </UnfoldingSegment>
                          </PageContent>
                      </UnfoldingSegment>
                  </PageContent>
              </UnfoldingSegment>
          </PageContent>
        </div>
      </div>
    </div>
  );
}
