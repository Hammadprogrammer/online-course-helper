import React from 'react';
import styles from './logo.module.scss';

interface LogoProps {
  theme?: 'dark' | 'light';
  size?: 'md' | 'sm';
}

const Logo: React.FC<LogoProps> = ({ theme = 'dark', size = 'md' }) => (
  <span className={`${styles.logo} ${styles[theme]} ${styles[size]}`} aria-label="Class Taker Service">
    <span className={styles.mark} aria-hidden="true">
      <span className={styles.a}>C</span><span className={styles.e}>T</span><span className={styles.h}>S</span>
    </span>
    <span className={styles.text} aria-hidden="true">
      <span className={styles.top}>Class <b>Taker</b></span>
      <span className={styles.bottom}>Service</span>
    </span>
  </span>
);

export default Logo;
