import React from 'react';
import { Heart, MapPin, Globe } from 'lucide-react';

const DistanceSeparator = () => {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Decorative line with heart */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-medium to-transparent"></div>
          <div className="mx-6 relative">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center shadow-[var(--shadow-glow)]">
              <Heart className="w-8 h-8 text-white floating-heart" />
            </div>
            {/* Sparkle decorations */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-gold-medium rounded-full sparkle animation-delay-500"></div>
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-rose-medium rounded-full sparkle animation-delay-1000"></div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-rose-medium via-transparent to-transparent"></div>
        </div>
        
        {/* Main message */}
        <div className="text-center space-y-6">
          <h2 className="font-handwritten text-4xl md:text-6xl font-bold text-primary">
            No Distance Can Change Our Bond
          </h2>
          
          <div className="flex items-center justify-center space-x-8 text-muted-foreground">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-rose-medium" />
              <span className="font-playful">Tirupattur</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Globe className="w-6 h-6 text-gold-medium floating-heart" />
              <span className="font-playful text-lg">💕</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-rose-medium" />
              <span className="font-playful">Bangalore</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-rose-light to-gold-light p-6 rounded-2xl max-w-2xl mx-auto">
            <p className="font-playful text-lg text-foreground">
              "Distance means nothing when someone means everything. 
              Though we may be separated by miles, we are connected by love, 
              memories, and an unbreakable sibling bond that grows stronger each day."
            </p>
          </div>
          
          {/* Decorative elements */}
          <div className="flex justify-center space-x-4 mt-8">
            <Heart className="w-6 h-6 text-primary floating-heart" />
            <Heart className="w-4 h-4 text-rose-medium floating-heart animation-delay-500" />
            <Heart className="w-5 h-5 text-gold-medium floating-heart animation-delay-1000" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistanceSeparator;