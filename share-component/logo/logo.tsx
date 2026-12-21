import React from 'react';
import Image from 'next/image';
import styles from './logo.module.scss';

interface LogoProps {
  theme?: 'dark' | 'light';
  size?: 'md' | 'sm';
}

const Logo: React.FC<LogoProps> = ({ theme = 'dark', size = 'md' }) => (
  <span className={`${styles.logo} ${styles[theme]} ${styles[size]}`} role="img" aria-label="Class Taker Service">
    <Image
      src="/cts.png"
      alt=""
      width={220}
      height={58}
      priority
      className={styles.image}
      aria-hidden="true"
    />
  </span>
);

export default Logo;
