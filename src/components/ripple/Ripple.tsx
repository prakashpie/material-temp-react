import React, { useState, useLayoutEffect, MouseEvent } from 'react';
import { cn } from '../../lib/utils';

interface RippleProps {
  color?: string;
  duration?: number;
}

interface RippleCircle {
  x: number;
  y: number;
  size: number;
  id: number;
}

const Ripple: React.FC<RippleProps> = ({ color = 'bg-current', duration = 600 }) => {
  const [ripples, setRipples] = useState<RippleCircle[]>([]);

  useLayoutEffect(() => {
    let bounce: number | undefined;
    if (ripples.length > 0) {
      clearTimeout(bounce);
      bounce = window.setTimeout(() => {
        setRipples([]);
      }, duration * 2);
    }

    return () => clearTimeout(bounce);
  }, [ripples.length, duration]);

  const addRipple = (event: MouseEvent<HTMLDivElement>) => {
    const container = event.currentTarget.getBoundingClientRect();
    const size = container.width > container.height ? container.width : container.height;

    const x = event.clientX - container.left - size / 2;
    const y = event.clientY - container.top - size / 2;

    const newRipple = {
      x,
      y,
      size,
      id: Date.now(),
    };

    setRipples((prev) => [...prev, newRipple]);
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[inherit]"
      onMouseDown={addRipple}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={cn(
            "absolute rounded-full opacity-25 animate-ripple pointer-events-none",
            color
          )}
          style={{
            top: ripple.y,
            left: ripple.x,
            width: ripple.size,
            height: ripple.size,
            transform: 'scale(0)',
            animationDuration: `${duration}ms`,
          }}
        />
      ))}
    </div>
  );
};

export default Ripple;
