import React, { useEffect, useState } from 'react';
import './BackgroundGlitter.css';

const BackgroundGlitter = () => {
  const [glitters, setGlitters] = useState([]);

  useEffect(() => {
    // Generate 40 random glitter particles for a subtle effect
    const newGlitters = Array.from({ length: 40 }).map((_, i) => {
      // Randomly assign some glitters the accent color for variety
      const isAccent = Math.random() > 0.8;
      
      return {
        id: i,
        left: `${Math.random() * 100}vw`,
        top: `${Math.random() * 100}vh`,
        animationDuration: `${Math.random() * 5 + 4}s`, // Slower: between 4s and 9s
        animationDelay: `${Math.random() * 5}s`,
        size: `${Math.random() * 3 + 1.5}px`, // between 1.5px and 4.5px
        isAccent
      };
    });
    
    setGlitters(newGlitters);
  }, []);

  return (
    <div className="glitter-container">
      {glitters.map(glitter => (
        <div
          key={glitter.id}
          className={`glitter-particle ${glitter.isAccent ? 'accent-glitter' : ''}`}
          style={{
            left: glitter.left,
            top: glitter.top,
            width: glitter.size,
            height: glitter.size,
            animationDuration: glitter.animationDuration,
            animationDelay: glitter.animationDelay
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundGlitter;
