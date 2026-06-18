'use client';

import { useEffect, useRef } from 'react';

export default function ShowReel2() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frameCount = 151;

    const currentFrame = (index: number) =>
      `/frames/ezgif-8f9ec41fd7731530-jpg/ezgif-frame-${String(
        index
      ).padStart(3, '0')}.jpg`;

    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const canvas = canvasRef.current!;
    const context = canvas.getContext('2d');

    if (!context) return;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';

    const render = (index: number) => {
      const img = images[index];

      if (!img || !img.complete) return;

      const dpr = window.devicePixelRatio || 1;

      canvas.width = 700 * dpr;
      canvas.height = 900 * dpr;

      canvas.style.width = '700px';
      canvas.style.height = '1000px';

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);

      context.clearRect(0, 0, 700, 900);

      const canvasWidth = 700;
      const canvasHeight = 900;

      const imgRatio = img.width / img.height;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth;
      let drawHeight;
      let offsetX;
      let offsetY;

      if (imgRatio > canvasRatio) {
        drawHeight = canvasHeight;
        drawWidth = drawHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvasWidth;
        drawHeight = drawWidth / imgRatio;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      context.drawImage(
        img,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight
      );
    };

    images[0].onload = () => render(0);

    const section = document.getElementById('showreel2');

    const handleScroll = () => {
      if (!section) return;

      const rect = section.getBoundingClientRect();

      const start = rect.top;
      const end = rect.bottom - window.innerHeight;

      const progress = Math.min(
        Math.max(-start / (end - start), 0),
        1
      );

      const frameIndex = Math.min(
        frameCount - 1,
        Math.round(progress * (frameCount - 1))
      );

      requestAnimationFrame(() => {
        render(frameIndex);
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="showreel2"
      style={{
        height: '500vh',
        position: 'relative',
        background: '#050508',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '55vw',
            maxWidth: '700px',
            height: '85vh',
            maxHeight: '900px',
            borderRadius: '24px',
            boxShadow:
              '0 20px 80px rgba(124,106,255,0.25)',
          }}
        />
      </div>
    </section>
  );
}