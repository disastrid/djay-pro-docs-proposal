import clsx from 'clsx';
import {usePlatform} from '@site/src/theme/PlatformContext';
import styles from './PlatformButtons.module.css';

export default function PlatformButtons() {
  const {platform, setPlatform, platforms} = usePlatform();

  return (
    <div className={styles.group} role="group" aria-label="Select platform">
      {platforms.map(({id, label}) => {
        const isActive = platform === id;
        return (
          <button
            key={id}
            type="button"
            className={clsx(styles.button, isActive && styles.active)}
            aria-pressed={isActive}
            onClick={() => setPlatform(id)}>
            {label}
          </button>
        );
      })}
    </div>
  );
}
