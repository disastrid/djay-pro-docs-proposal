import {usePlatform} from '@site/src/theme/PlatformContext';

/**
 * Renders children only when the globally selected platform matches `is`.
 */
export default function PlatformOnly({is, children}) {
  const {platform} = usePlatform();
  const allowed = Array.isArray(is) ? is : [is];
  if (!allowed.includes(platform)) {
    return null;
  }
  return <>{children}</>;
}
