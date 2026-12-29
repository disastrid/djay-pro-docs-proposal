import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

export const PLATFORMS = [
  {id: 'mac', label: 'Mac'},
  {id: 'windows', label: 'Windows'},
  {id: 'ios', label: 'iOS'},
  {id: 'android', label: 'Android'},
];

const VALID_PLATFORM_IDS = new Set(PLATFORMS.map((p) => p.id));
const DEFAULT_PLATFORM = 'mac';
const STORAGE_KEY = 'djay-platform';
const QUERY_PARAM = 'platform';

function normalizePlatform(value) {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase();
  return VALID_PLATFORM_IDS.has(normalized) ? normalized : null;
}

function readQueryParam() {
  if (!ExecutionEnvironment.canUseDOM) return null;
  const params = new URLSearchParams(window.location.search);
  return normalizePlatform(params.get(QUERY_PARAM));
}

function readStoredPlatform() {
  if (!ExecutionEnvironment.canUseDOM) return null;
  try {
    return normalizePlatform(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function writeStoredPlatform(platform) {
  if (!ExecutionEnvironment.canUseDOM) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, platform);
  } catch {
    // Ignore storage errors (e.g., restricted/private browsing contexts).
  }
}

function writeQueryParam(platform) {
  if (!ExecutionEnvironment.canUseDOM) return;
  const url = new URL(window.location.href);
  url.searchParams.set(QUERY_PARAM, platform);
  window.history.replaceState(null, '', url.toString());
}

const PlatformContext = createContext({
  platform: DEFAULT_PLATFORM,
  setPlatform: () => {},
  platforms: PLATFORMS,
});

export function PlatformProvider({children}) {
  const [platform, setPlatformState] = useState(DEFAULT_PLATFORM);

  useEffect(() => {
    const fromQuery = readQueryParam();
    if (fromQuery) {
      setPlatformState(fromQuery);
      writeStoredPlatform(fromQuery);
    } else {
      const fromStorage = readStoredPlatform();
      if (fromStorage) {
        setPlatformState(fromStorage);
        writeQueryParam(fromStorage);
      }
    }

    const handlePopState = () => {
      const next = readQueryParam();
      if (next) {
        setPlatformState(next);
        writeStoredPlatform(next);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setPlatform = useCallback((nextValue) => {
    const valid = normalizePlatform(nextValue);
    if (!valid) return;
    setPlatformState(valid);
    writeStoredPlatform(valid);
    writeQueryParam(valid);
  }, []);

  const value = useMemo(
    () => ({platform, setPlatform, platforms: PLATFORMS}),
    [platform, setPlatform],
  );

  return (
    <PlatformContext.Provider value={value}>
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  return useContext(PlatformContext);
}
