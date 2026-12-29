import {usePlatform} from '@site/src/theme/PlatformContext';
import styles from './PlatformDropdown.module.css';

export default function PlatformDropdown({mobile}) {
  const {platform, setPlatform, platforms} = usePlatform();
  const selectId = mobile ? 'platform-select-mobile' : 'platform-select-desktop';

  return (
    <div className={mobile ? styles.mobileWrapper : styles.wrapper}>
      <label className={styles.label} htmlFor={selectId}>
        Platform
      </label>
      <select
        id={selectId}
        className={styles.select}
        aria-label="Select platform"
        value={platform}
        onChange={(event) => setPlatform(event.target.value)}>
        {platforms.map(({id, label}) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
