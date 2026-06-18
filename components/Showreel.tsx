'use client';

import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';

import { useRef } from 'react';

export default function Showreel() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.6],
    [0.7, 1]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.6],
    [40, 0]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0.4, 0.8],
    [0, 1]
  );

  return (
    <section
      ref={sectionRef}
      style={{
        height: '250vh',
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
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            scale,
            borderRadius,
            overflow: 'hidden',
            width: '90vw',
            height: '80vh',
            position: 'relative',
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          >
            <source
              src="/showreel.mp4"
              type="video/mp4"
            />
          </video>

          <motion.div
            style={{
              opacity,
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              background:
                'linear-gradient(to top, rgba(0,0,0,.6), transparent)',
              textAlign: 'center',
              padding: '2rem',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                fontWeight: 800,
                color: 'white',
                marginBottom: '1rem',
              }}
            >
              Digital Experiences
            </h2>

            <p
              style={{
                fontSize: '1.2rem',
                maxWidth: '1000px',
                color: 'rgba(255,255,255,.8)',
              }}
            >
              Built for performance, scalability,
              and unforgettable user experiences.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}