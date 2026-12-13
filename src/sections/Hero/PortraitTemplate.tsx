import styles from './PortraitTemplate.module.css';

interface PortraitTemplateProps {
  initials: string;
  label: string;
}

export function PortraitTemplate({ initials, label }: PortraitTemplateProps) {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      role="img"
      aria-label={label}
      className={styles.svg}
      width={320}
      height={360}
    >
      <rect width="320" height="360" rx="12" className={styles.bg} />
      <path
        d="M0 72H320M0 144H320M0 216H320M0 288H320M80 0V360M160 0V360M240 0V360"
        className={styles.gridLine}
        strokeWidth="1"
      />
      <rect
        x="24"
        y="24"
        width="272"
        height="312"
        rx="8"
        className={styles.frame}
        strokeWidth="1"
      />
      <path
        d="M40 40H60M40 40V60M280 40H260M280 40V60M40 320H60M40 320V300M280 320H260M280 320V300"
        className={styles.accentStroke}
        strokeWidth="1.5"
      />
      <circle cx="160" cy="142" r="44" className={styles.badge} strokeWidth="1.5" />
      <path
        d="M92 268C92 230.445 122.445 200 160 200C197.555 200 228 230.445 228 268"
        className={styles.accentStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="160"
        y="154"
        textAnchor="middle"
        className={styles.initials}
        fontSize="30"
        fontWeight="700"
        letterSpacing="2"
      >
        {initials}
      </text>
    </svg>
  );
}
