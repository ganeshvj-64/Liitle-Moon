import React, { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import VirtualRakhiTying from '@/components/VirtualRakhiTying';
import PersonalizedMessage from '@/components/PersonalizedMessage';
import MemoryGallery from '@/components/MemoryGallery';
import DistanceSeparator from '@/components/DistanceSeparator';
import MissingTag from '@/components/MissingTag';
import MusicPlayer from '@/components/MusicPlayer';
import BrotherSisterAnimation from '@/components/BrotherSisterAnimation';
import floralDecoration from '@/assets/floral-decoration.png';


const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Page load animation
    setIsLoaded(true);

    // Create initial floating hearts
    const hearts = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: i * 200
    }));
    setFloatingHearts(hearts);
  }, []);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-background via-rose-light to-pink-soft ${isLoaded ? 'page-fade-in' : 'opacity-0'}`}>
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <img 
          src={floralDecoration} 
          alt="Decorative flowers" 
          className="absolute top-0 right-0 w-96 h-48 opacity-20"
        />
        <img 
          src={floralDecoration} 
          alt="Decorative flowers" 
          className="absolute bottom-0 left-0 w-96 h-48 opacity-20 transform rotate-180"
        />
        
        {/* Enhanced Floating Elements */}
        {floatingHearts.map((heart) => (
          <Heart
            key={heart.id}
            className="absolute w-6 h-6 text-primary/30 floating-heart"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              animationDelay: `${heart.delay}ms`
            }}
          />
        ))}
        <Sparkles className="absolute top-1/3 left-1/3 w-6 h-6 text-gold-light/50 floating-heart animation-delay-500" />
        <Sparkles className="absolute bottom-1/4 right-1/4 w-8 h-8 text-rose-light/60 floating-heart animation-delay-1500" />
      </div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="text-center py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-handwritten text-5xl md:text-7xl font-bold text-primary mb-4">
              Happy Rakshabandhan
            </h1>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Heart className="w-8 h-8 text-rose-medium floating-heart" />
              <p className="font-playful text-2xl md:text-3xl text-primary">
                For My My Little Moon❤👸🫂❤️🌍🌙
              </p>
              <Heart className="w-8 h-8 text-rose-medium floating-heart animation-delay-500" />
            </div>
            <p className="font-playful text-lg text-muted-foreground max-w-2xl mx-auto">
              A special celebration of our unbreakable bond, made with love from across the miles 💕
            </p>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-6xl mx-auto px-4 space-y-16">
          {/* Music Player Section */}
          <section>
            <MusicPlayer />
          </section>

          {/* Virtual Rakhi Tying Section */}
          <section>
            <VirtualRakhiTying />
          </section>

          {/* Distance Separator */}
          <DistanceSeparator />

          {/* Personalized Message Section */}
          <section>
            <PersonalizedMessage />
          </section>

          {/* Memory Gallery Section */}
          <section>
            <MemoryGallery />
          </section>
          
          {/* Missing Tag Section */}
          <section className="py-12">
            <div className="max-w-4xl mx-auto text-center">
              <MissingTag />
            </div>
          </section>
          
          {/* Brother Sister Animation Section */}
          <section className="py-12">
            <div className="max-w-4xl mx-auto">
              <BrotherSisterAnimation />
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="text-center py-12 px-4 mt-16">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-primary/10 to-rose-medium/10 backdrop-blur-sm p-8 rounded-2xl border border-primary/20">
              <p className="font-handwritten text-3xl text-primary mb-4">
                Made with infinite love for My Kidd.
              </p>
              <div className="flex items-center justify-center space-x-2">
                <Heart className="w-6 h-6 text-rose-medium" />
                <p className="font-playful text-lg text-muted-foreground">
                  Your loving Big-Moon.
                </p>
                <Heart className="w-6 h-6 text-rose-medium" />
              </div>
              <div className="flex justify-center space-x-2 mt-4">
                <Sparkles className="w-5 h-5 text-gold-medium floating-heart" />
                <Heart className="w-4 h-4 text-primary floating-heart animation-delay-300" />
                <Sparkles className="w-5 h-5 text-gold-medium floating-heart animation-delay-600" />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;