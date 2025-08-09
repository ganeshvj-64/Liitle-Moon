import React, { useState } from 'react';
import { Camera, Heart } from 'lucide-react';
import childhoodMemory from '@/assets/childhood-memory.jpg';
import ImageModal from './ImageModal';

type Memory = {
  image: string;
  caption: string;
  description: string;
  story: string;
};

const MemoryGallery = () => {
  const memories: Memory[] = [
    {
      image: childhoodMemory,
      caption: "Forever Us",
      description: "This photo holds a piece of my heart — ❤️.",
      story: "This isn’t just a photo — it holds the warmth of moments we shared even when miles kept us apart. May life bless us with countless more memories together, wherever we are in this world. 🫂❤️🌍"
    }
  ];

  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  return (
    <div className="rakhi-card">
      <div className="text-center mb-8">
        <h2 className="font-handwritten text-4xl font-bold text-primary mb-4">
          Our Precious Memory
        </h2>
        <div className="flex items-center justify-center space-x-2">
          <Camera className="w-6 h-6 text-rose-medium" />
          <Heart className="w-4 h-4 text-gold-medium" />
          <Camera className="w-6 h-6 text-rose-medium" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        {memories.map((memory, index) => (
          <div
            key={index}
            className="memory-card group cursor-pointer"
            onClick={() => setSelectedMemory(memory)}
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img
                src={memory.image}
                alt={memory.description}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="font-handwritten text-white text-lg font-semibold mb-1">
                    {memory.caption}
                  </h4>
                  <p className="text-white/90 text-sm">
                    {memory.description}
                  </p>
                  <p className="text-white/70 text-xs mt-2">
                    💫 Click to view in full size
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-handwritten text-xl font-semibold text-primary mb-2">
                {memory.caption}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {memory.story}
              </p>
              <div className="flex justify-center">
                <Heart className="w-5 h-5 text-rose-medium" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <p className="font-playful text-lg text-muted-foreground italic">
         "She may be far, but a little sister is never truly away — she lives in the laughter we’ve shared, the memories that hold us close, and the moments waiting to be made. A bond like ours never fades. 💫🫂"
        </p>
      </div>

      {selectedMemory && (
        <ImageModal
          isOpen={!!selectedMemory}
          onClose={() => setSelectedMemory(null)}
          image={selectedMemory.image}
          caption={selectedMemory.caption}
          description={selectedMemory.description}
          story={selectedMemory.story}
        />
      )}
    </div>
  );
};

export default MemoryGallery;
