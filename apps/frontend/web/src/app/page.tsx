import { WorkbenchShell } from '../components/WorkbenchShell';
import { getWebEnv } from '../lib/env';

export default function WebHomePage() {
  const { portalUrl, apiUrl } = getWebEnv();
  return <WorkbenchShell portalUrl={portalUrl} apiUrl={apiUrl} />;
}
