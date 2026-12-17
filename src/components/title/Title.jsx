'use client'

import styles from './title.module.scss';
import { useState } from 'react';
import { useScroll, useMotionValueEvent, motion } from 'framer-motion';

export default function Title({ title, otherStyle = '', multiplier = 1.6 }) {
  const letters = title.split('');
  const [scroll, setScroll] = useState(0);
  const fontSize = `calc(100vw / ${letters.length} * ${multiplier})`;

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScroll(latest);
  });

  return (
    <div className='relative flex w-full justify-center'>
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: .5, delay: .5, ease: 'easeIn'}}
        className='pointer-events-none absolute inset-0 origin-right light:bg-lightBackground darkTheme:bg-darkBackground'
      />
      <motion.h1
        className={`${styles.title} ${otherStyle} inline-block bg-gradient-to-r from-darkPrimary to-darkAccent bg-clip-text text-transparent theme2:from-theme2-primary theme2:to-theme2-accent theme3:from-theme3-primary theme3:to-theme3-accent`}
        style={{ scale: scroll / 600 + 1 }}
      >
        {letters.map((letter, index) => (
          <span className={`${styles[`span${index}`]}`} key={index} style={{ fontVariationSettings: `'wght' ${scroll + 400}`, fontSize }}>
            {letter}
          </span>
        ))}
      </motion.h1>
    </div>
  );
}
