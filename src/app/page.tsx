import styles from "./page.module.css";

export default function Home() {
  // Your Adsterra/Monetag Direct Link
  const targetLink = "https://www.effectivegatecpm.com/pszs9rb5cr?key=548402c8c7afb0fa6b37607ef68f0dca";

  return (
    <div className={styles.container}>
      <main className={`${styles.card} glass`}>
        <div className={styles.iconWrapper}>
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>

        <h1 className={styles.title}>Python Automation Script</h1>
        <p className={styles.description}>
          Your automated tool for Task X is ready for download.
          Click the button below to retrieve the script package.
        </p>

        <a href={targetLink} className={styles.downloadBtn}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Script Now
        </a>

        <div className={styles.footer}>
          <p>Scan Status: <strong>Secure</strong></p>
          <p>Size: <strong>2.4 MB</strong> | Version: <strong>1.0.4</strong></p>
        </div>
      </main>

      <div
        suppressHydrationWarning
        style={{ marginTop: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}
      >
        &copy; {new Date().getFullYear()} TechResources Hub. All rights reserved.
      </div>
    </div>
  );
}
