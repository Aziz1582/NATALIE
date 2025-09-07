import React, { useEffect, useRef } from 'react';

interface VoiceWaveformProps {
  isActive: boolean;
  className?: string;
}

const VoiceWaveform: React.FC<VoiceWaveformProps> = ({ isActive, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (isActive) {
        const bars = 20;
        const barWidth = canvas.width / bars;
        
        for (let i = 0; i < bars; i++) {
          const height = Math.random() * canvas.height * 0.8 + 10;
          const x = i * barWidth;
          const y = (canvas.height - height) / 2;
          
          const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
          gradient.addColorStop(0, '#8B5CF6');
          gradient.addColorStop(1, '#00D4FF');
          
          ctx.fillStyle = gradient;
          ctx.fillRect(x, y, barWidth - 2, height);
        }
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive]);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={60}
      className={`${className} rounded-lg`}
    />
  );
};

export default VoiceWaveform;