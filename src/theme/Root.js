import {PlatformProvider} from './PlatformContext';

export default function Root({children}) {
  return <PlatformProvider>{children}</PlatformProvider>;
}
