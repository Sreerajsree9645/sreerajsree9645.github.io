import styles from './ProjectIllustration.module.css';

interface ProjectIllustrationProps {
  id: string;
}

export function ProjectIllustration({ id }: ProjectIllustrationProps) {
  return (
    <div className={styles.canvas} aria-hidden="true">
      {id === 'supertip' ? (
        <svg viewBox="0 0 210 120" fill="none" className={styles.svg}>
          <rect
            x="12"
            y="14"
            width="84"
            height="92"
            rx="10"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect
            x="24"
            y="26"
            width="24"
            height="24"
            rx="4"
            className={styles.strokeDeep}
            strokeWidth="1.8"
          />
          <rect x="30" y="32" width="12" height="12" rx="2" className={styles.deep} />
          <rect
            x="60"
            y="26"
            width="24"
            height="24"
            rx="4"
            className={styles.strokeDeep}
            strokeWidth="1.8"
          />
          <rect x="66" y="32" width="12" height="12" rx="2" className={styles.vibrant} />
          <rect
            x="24"
            y="62"
            width="24"
            height="24"
            rx="4"
            className={styles.strokeDeep}
            strokeWidth="1.8"
          />
          <rect x="30" y="68" width="12" height="12" rx="2" className={styles.mid} />
          <rect x="60" y="62" width="10" height="10" rx="2" className={styles.deep} />
          <rect x="74" y="76" width="10" height="10" rx="2" className={styles.soft} />
          <rect
            x="112"
            y="20"
            width="86"
            height="34"
            rx="8"
            className={styles.surface}
            strokeWidth="1.4"
          />
          <rect x="122" y="31" width="38" height="6" rx="3" className={styles.deep} />
          <rect x="122" y="41" width="60" height="5" rx="2.5" className={styles.soft} />
          <rect
            x="112"
            y="64"
            width="86"
            height="36"
            rx="8"
            className={styles.surface}
            strokeWidth="1.4"
          />
          <rect x="122" y="75" width="44" height="6" rx="3" className={styles.vibrant} />
          <rect x="122" y="85" width="52" height="5" rx="2.5" className={styles.soft} />
        </svg>
      ) : null}

      {id === 'pocket-mart' ? (
        <svg viewBox="0 0 210 120" fill="none" className={styles.svg}>
          <rect
            x="14"
            y="16"
            width="76"
            height="88"
            rx="10"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="24" y="26" width="24" height="24" rx="6" className={styles.soft} />
          <rect x="54" y="26" width="24" height="24" rx="6" className={styles.mid} />
          <rect x="24" y="56" width="24" height="24" rx="6" className={styles.vibrant} />
          <rect x="54" y="56" width="24" height="24" rx="6" className={styles.soft} />
          <rect x="24" y="86" width="54" height="8" rx="4" className={styles.deep} />
          <path
            d="M90 60H122M122 60L138 34H154M122 60L138 86H154"
            className={styles.strokeDeep}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect
            x="154"
            y="20"
            width="42"
            height="28"
            rx="7"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="162" y="31" width="26" height="6" rx="3" className={styles.deep} />
          <rect
            x="154"
            y="72"
            width="42"
            height="28"
            rx="7"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="162" y="83" width="26" height="6" rx="3" className={styles.mid} />
        </svg>
      ) : null}

      {id === 'bnova-ai' ? (
        <svg viewBox="0 0 210 120" fill="none" className={styles.svg}>
          <rect
            x="12"
            y="24"
            width="54"
            height="72"
            rx="8"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <rect x="20" y="35" width="38" height="6" rx="3" className={styles.soft} />
          <rect x="20" y="47" width="38" height="6" rx="3" className={styles.soft} />
          <rect x="20" y="59" width="38" height="6" rx="3" className={styles.soft} />
          <rect x="20" y="71" width="26" height="6" rx="3" className={styles.mid} />
          <path d="M66 60H90" className={styles.strokeDeep} strokeWidth="1.8" />
          <rect x="90" y="38" width="44" height="44" rx="12" className={styles.deep} />
          <rect x="102" y="55" width="20" height="10" rx="5" className={styles.surface} />
          <path d="M134 60H158" className={styles.strokeDeep} strokeWidth="1.8" />
          <rect
            x="158"
            y="20"
            width="38"
            height="22"
            rx="6"
            className={styles.surface}
            strokeWidth="1.4"
          />
          <rect
            x="158"
            y="49"
            width="38"
            height="22"
            rx="6"
            className={styles.surface}
            strokeWidth="1.4"
          />
          <rect
            x="158"
            y="78"
            width="38"
            height="22"
            rx="6"
            className={styles.surface}
            strokeWidth="1.4"
          />
          <circle cx="177" cy="31" r="4" className={styles.mid} />
          <circle cx="177" cy="60" r="4" className={styles.deep} />
          <circle cx="177" cy="89" r="4" className={styles.vibrant} />
        </svg>
      ) : null}

      {id === 'online-bus-tracking' ? (
        <svg viewBox="0 0 210 120" fill="none" className={styles.svg}>
          <rect
            x="12"
            y="14"
            width="186"
            height="92"
            rx="10"
            className={styles.surface}
            strokeWidth="1.5"
          />
          <path
            d="M32 82C64 82 68 38 106 38C144 38 148 76 178 76"
            className={styles.strokeSoft}
            strokeWidth="2.5"
            strokeDasharray="5 5"
          />
          <path
            d="M32 82C64 82 68 38 106 38"
            className={styles.strokeDeep}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="82" r="7" className={styles.mid} />
          <circle cx="106" cy="38" r="11" className={styles.soft} />
          <circle cx="106" cy="38" r="5" className={styles.deep} />
          <circle cx="178" cy="76" r="7" className={styles.vibrant} />
          <rect x="82" y="72" width="48" height="18" rx="9" className={styles.soft} />
          <rect x="92" y="79" width="28" height="4" rx="2" className={styles.deep} />
        </svg>
      ) : null}
    </div>
  );
}
