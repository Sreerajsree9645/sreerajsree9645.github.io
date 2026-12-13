import styles from './CapabilityIllustration.module.css';

interface CapabilityIllustrationProps {
  id: string;
}

export function CapabilityIllustration({ id }: CapabilityIllustrationProps) {
  return (
    <div className={styles.frame} aria-hidden="true">
      {id === 'frontend-mobile' ? (
        <svg viewBox="0 0 240 100" fill="none" className={styles.svg}>
          <rect
            x="16"
            y="12"
            width="150"
            height="76"
            rx="8"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <path d="M16 28H166" className={styles.strokeSoft} strokeWidth="1.2" />
          <circle cx="28" cy="20" r="2.5" className={styles.blueSoft} />
          <circle cx="37" cy="20" r="2.5" className={styles.blueMid} />
          <circle cx="46" cy="20" r="2.5" className={styles.blueDeep} />
          <rect x="28" y="38" width="54" height="12" rx="4" className={styles.blueSoft} />
          <rect x="28" y="56" width="84" height="8" rx="4" className={styles.tint} />
          <rect x="28" y="70" width="66" height="8" rx="4" className={styles.tint} />
          <rect
            x="148"
            y="24"
            width="64"
            height="68"
            rx="10"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="158" y="34" width="44" height="18" rx="4" className={styles.blueMid} />
          <rect x="158" y="58" width="44" height="8" rx="4" className={styles.blueSoft} />
          <rect x="158" y="72" width="30" height="8" rx="4" className={styles.blueDeep} />
        </svg>
      ) : null}

      {id === 'backend-saas' ? (
        <svg viewBox="0 0 240 100" fill="none" className={styles.svg}>
          <rect
            x="18"
            y="34"
            width="52"
            height="32"
            rx="8"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="28" y="46" width="32" height="8" rx="4" className={styles.blueDeep} />
          <path
            d="M70 50H96M96 50L116 26H134M96 50H134M96 50L116 74H134"
            className={styles.strokeDeep}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect
            x="134"
            y="14"
            width="44"
            height="22"
            rx="6"
            className={styles.tint}
            strokeWidth="1.3"
          />
          <rect
            x="134"
            y="39"
            width="44"
            height="22"
            rx="6"
            className={styles.surface}
            strokeWidth="1.3"
          />
          <rect
            x="134"
            y="64"
            width="44"
            height="22"
            rx="6"
            className={styles.tint}
            strokeWidth="1.3"
          />
          <rect x="142" y="22" width="28" height="6" rx="3" className={styles.blueVibrant} />
          <rect x="142" y="47" width="28" height="6" rx="3" className={styles.blueDeep} />
          <rect x="142" y="72" width="28" height="6" rx="3" className={styles.blueMid} />
          <ellipse cx="206" cy="30" rx="18" ry="7" className={styles.blueSoft} />
          <path
            d="M188 30V70C188 73.9 196.1 77 206 77C215.9 77 224 73.9 224 70V30"
            className={styles.strokeDeep}
            strokeWidth="1.5"
          />
          <path
            d="M188 50C188 53.9 196.1 57 206 57C215.9 57 224 53.9 224 50"
            className={styles.strokeSoft}
            strokeWidth="1.2"
          />
        </svg>
      ) : null}

      {id === 'cloud-devops' ? (
        <svg viewBox="0 0 240 100" fill="none" className={styles.svg}>
          <path
            d="M26 68H214"
            className={styles.strokeSoft}
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="40" cy="68" r="10" className={styles.surface} strokeWidth="1.5" />
          <circle cx="40" cy="68" r="4" className={styles.blueDeep} />
          <circle cx="96" cy="68" r="10" className={styles.surface} strokeWidth="1.5" />
          <circle cx="96" cy="68" r="4" className={styles.blueVibrant} />
          <path d="M50 68H86M106 68H142" className={styles.strokeDeep} strokeWidth="1.8" />
          <rect
            x="142"
            y="54"
            width="38"
            height="28"
            rx="8"
            className={styles.tint}
            strokeWidth="1.5"
          />
          <path
            d="M153 68L159 74L170 62"
            className={styles.strokeDeep}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M64 38C64 29.7 70.7 23 79 23C81.8 23 84.4 23.8 86.6 25.1C89.5 17.4 97 12 105.8 12C117.1 12 126.2 21.1 126.2 32.4C126.2 33 126.2 33.7 126.1 34.3C132.4 35.6 137 41.2 137 47.8C137 55.4 130.8 61.5 123.2 61.5H77.5C70 61.5 64 55.5 64 48V38Z"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <path
            d="M196 32L204 42L218 24"
            className={styles.strokeDeep}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="190" y="18" width="34" height="34" rx="17" className={styles.blueSoft} />
          <path
            d="M199 35L205 41L216 29"
            className={styles.strokeDeep}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}

      {id === 'ai-workflows' ? (
        <svg viewBox="0 0 240 100" fill="none" className={styles.svg}>
          <rect
            x="16"
            y="24"
            width="60"
            height="52"
            rx="8"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="24" y="34" width="44" height="7" rx="3.5" className={styles.blueSoft} />
          <rect x="24" y="46" width="34" height="7" rx="3.5" className={styles.blueSoft} />
          <rect x="24" y="58" width="24" height="7" rx="3.5" className={styles.blueMid} />
          <path d="M76 50H104" className={styles.strokeDeep} strokeWidth="1.8" />
          <rect x="104" y="30" width="40" height="40" rx="10" className={styles.blueDeep} />
          <rect x="114" y="44" width="20" height="12" rx="4" className={styles.surface} />
          <path
            d="M144 50H168M168 50L184 26H196M168 50H196M168 50L184 74H196"
            className={styles.strokeDeep}
            strokeWidth="1.5"
          />
          <circle cx="208" cy="26" r="11" className={styles.tint} strokeWidth="1.4" />
          <circle cx="208" cy="50" r="11" className={styles.surface} strokeWidth="1.4" />
          <circle cx="208" cy="74" r="11" className={styles.tint} strokeWidth="1.4" />
          <circle cx="208" cy="26" r="4" className={styles.blueMid} />
          <circle cx="208" cy="50" r="4" className={styles.blueDeep} />
          <circle cx="208" cy="74" r="4" className={styles.blueVibrant} />
        </svg>
      ) : null}
    </div>
  );
}
