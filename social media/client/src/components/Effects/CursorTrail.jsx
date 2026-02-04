import { useEffect, useRef } from 'react';
import './CursorTrail.css';

const CursorTrail = ({ config }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationFrameId = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!config?.enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let customImage = null;

    // Load custom image if type is custom
    if (config.type === 'custom' && config.image) {
      customImage = new Image();
      customImage.src = config.image;
    }

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particle
    const createParticle = (x, y) => {
      const particleCount = config.particleCount || 15;
      const particleSize = config.particleSize || 3;

      // Limit total particles
      if (particles.current.length > particleCount * 3) {
        particles.current = particles.current.slice(-particleCount * 2);
      }

      for (let i = 0; i < 2; i++) {
        const particle = {
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          size: Math.random() * particleSize + 1,
          speedX: (Math.random() - 0.5) * 2,
          speedY: (Math.random() - 0.5) * 2 - 1, // Slight upward bias
          life: 60,
          maxLife: 60,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
        };

        // Color based on type
        if (config.type === 'rainbow') {
          particle.hue = Math.random() * 360;
        } else {
          particle.color = config.color || '#FFD700';
        }

        particles.current.push(particle);
      }
    };

    // Draw sparkle
    const drawSparkle = (ctx, particle, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = config.type === 'rainbow'
        ? `hsla(${particle.hue}, 100%, 60%, ${opacity})`
        : particle.color;

      // Draw diamond shape
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.beginPath();
      const size = particle.size;
      ctx.moveTo(0, -size * 2);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, size * 2);
      ctx.lineTo(-size, 0);
      ctx.lineTo(0, -size * 2);
      ctx.fill();

      // Draw glow
      ctx.beginPath();
      ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // Draw heart
    const drawHeart = (ctx, particle, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = config.type === 'rainbow'
        ? `hsla(${particle.hue}, 100%, 60%, ${opacity})`
        : particle.color;

      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);

      const size = particle.size;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.3);
      ctx.bezierCurveTo(-size, -size * 0.5, -size * 2, size * 0.3, 0, size * 1.5);
      ctx.bezierCurveTo(size * 2, size * 0.3, size, -size * 0.5, 0, size * 0.3);
      ctx.fill();
      ctx.restore();
    };

    // Draw star
    const drawStar = (ctx, particle, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = config.type === 'rainbow'
        ? `hsla(${particle.hue}, 100%, 60%, ${opacity})`
        : particle.color;

      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);

      const size = particle.size;
      const spikes = 5;
      const outerRadius = size * 2;
      const innerRadius = size;

      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (Math.PI / spikes) * i - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Draw custom image
    const drawCustom = (ctx, particle, opacity) => {
      if (!customImage || !customImage.complete) return;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);

      const size = particle.size * 4;
      ctx.drawImage(customImage, -size / 2, -size / 2, size, size);
      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current = particles.current.filter((particle) => {
        particle.life--;
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.rotation += particle.rotationSpeed;
        particle.speedY += 0.02; // Gravity

        const opacity = particle.life / particle.maxLife;

        if (opacity <= 0) return false;

        // Draw based on type
        switch (config.type) {
          case 'hearts':
            drawHeart(ctx, particle, opacity);
            break;
          case 'stars':
            drawStar(ctx, particle, opacity);
            break;
          case 'custom':
            drawCustom(ctx, particle, opacity);
            break;
          case 'sparkles':
          case 'rainbow':
          default:
            drawSparkle(ctx, particle, opacity);
            break;
        }

        return true;
      });

      animationFrameId.current = requestAnimationFrame(animate);
    };

    // Mouse move handler
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      createParticle(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [config]);

  if (!config?.enabled) return null;

  return <canvas ref={canvasRef} className="cursor-trail-canvas" />;
};

export default CursorTrail;
