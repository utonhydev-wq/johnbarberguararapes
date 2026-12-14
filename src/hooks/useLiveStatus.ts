import { useEffect, useState } from 'react';
import { getBusinessStatus, type LiveBusinessStatus } from '../utils/businessHours';

export function useLiveStatus(refreshMs = 30_000): LiveBusinessStatus {
  const [status, setStatus] = useState<LiveBusinessStatus>(() => getBusinessStatus());

  useEffect(() => {
    const update = () => setStatus(getBusinessStatus());
    const id = window.setInterval(update, refreshMs);
    return () => window.clearInterval(id);
  }, [refreshMs]);

  return status;
}
