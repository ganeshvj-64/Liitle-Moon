import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

const PersonalizedMessage = () => {
  return (
    <div className="rakhi-card">
      <div className="text-center mb-6">
        <h2 className="font-handwritten text-5xl font-bold text-primary mb-2">
          My Promise to You
        </h2>
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="w-6 h-6 text-gold-medium" />
          <Heart className="w-4 h-4 text-rose-medium" />
          <Sparkles className="w-6 h-6 text-gold-medium" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-rose-light to-pink-soft p-8 rounded-2xl border border-rose-medium/20">
        <div className="font-playful text-lg leading-relaxed text-foreground space-y-4">
          <p className="text-xl font-semibold text-primary mb-4">
            My Happiness 🫂❤️🌍,
          </p>
          
          <p>
            Though miles may separate us and time zones may differ, the bond we share 
            transcends all distances. You are not just my sister; you are my first friend, 
            my confidant, and the keeper of my childhood secrets.
          </p>
          
          <p>
            I promise to always be there for you, whether you need someone to celebrate 
            your victories with or someone to lean on during tough times. No matter where 
            life takes us, you will always have a brother who loves you unconditionally.
          </p>
          
          <p>
            Your laughter is my favorite sound, your happiness my greatest joy. I promise 
            to protect not just you, but also your dreams and aspirations. You inspire me 
            every day to be better, to do better.
          </p>
          
          <p className="text-primary font-semibold">
            This Rakshabandhan, even though I can't be there to tie the rakhi myself, 
            know that my love, prayers, and promises are wrapped around you like the 
            strongest thread of protection.
          </p>
          
          <div className="text-center mt-6 pt-4 border-t border-rose-medium/30">
            <p className="font-handwritten text-2xl text-primary">
              With all my love and endless hugs,
            </p>
            <p className="font-handwritten text-xl text-rose-deep mt-2">
              Your loving Big-Moon 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedMessage;