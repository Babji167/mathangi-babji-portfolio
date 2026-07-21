'use client';

import dynamic from 'next/dynamic';
import styles from '../page.module.css';

const VideoIntro = dynamic(() => import('./VideoIntro'), {
  ssr: false,
  loading: () => (
    <div className={styles.loadingScreen}>
      <div className={styles.loadingSpinner} />
    </div>
  ),
});

export default function ClientHero() {
  return (
    <VideoIntro
      name={{
        first: 'Mathangi',
        last: 'Babji',
      }}
      tagline="DATA ANALYST"
      role="Transforming Data into Meaningful Insights through Analytics, Business Intelligence & Artificial Intelligence."
    />
  );
}