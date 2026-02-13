import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-construction.dim_1600x700.png"
          alt="Construction site"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <img
              src="/assets/generated/mannukkandy-logo.dim_512x512.png"
              alt="Mannukkandy Logo"
              className="h-16 w-16 object-contain"
            />
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
                Mannukkandy
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-primary">
                Engineering Services
              </p>
            </div>
          </div>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Building excellence through quality construction and skilled manpower solutions
          </p>

          <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl">
            We deliver comprehensive construction services and provide highly trained manpower to meet your project needs. With a commitment to safety, quality, and timely delivery, we are your trusted partner in building success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="text-base">
              <a href="#services">
                Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
