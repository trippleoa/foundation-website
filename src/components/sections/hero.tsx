import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full">
      <Image
        src="https://placehold.co/1600x900.png"
        alt="Happy children and women"
        data-ai-hint="happy children charity"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container max-w-4xl text-white">
          <h1 className="font-headline text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
            Building Brighter Futures, Together
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-200 sm:text-xl">
            We are dedicated to empowering women and children in need, providing
            hope, support, and opportunities for a better life.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/donate">Donate Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link href="#about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
