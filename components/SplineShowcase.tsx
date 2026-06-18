'use client';

import Spline from '@splinetool/react-spline';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SplineShowcase() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.7, 1, 1.2]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [200, -200]
  );

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    [15, 0]
  );

  return (
    <section
      ref={ref}
      style={{
        height: '200vh',
        position: 'relative',
        background: '#050508',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            width: '100%',
            height: '100%',
            scale,
            y,
            rotateX,
            transformPerspective: 1500,
          }}
        >
          <Spline scene="https://prod.spline.design/0ADBVtTiAKnoHIKN/scene.splinecode" />
        </motion.div>
      </div>
    </section>
  );
}