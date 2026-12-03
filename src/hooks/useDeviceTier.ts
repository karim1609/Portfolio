import { useEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export type DeviceTier = 'high' | 'medium' | 'low';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Device-aware quality tier for 3D rendering.
 * Combines CPU, memory, pointer type, reduced-motion, and data-saver hints.
 */
export function useDeviceTier(): DeviceTier {
  const reducedMotion = usePrefersReducedMotion();
  const coarsePointer = useMediaQuery('(pointer: coarse)');
  const [tier, setTier] = useState<DeviceTier>('high');

  useEffect(() => {
    if (typeof navigator === 'undefined') return;

    const nav = navigator as Navigator & {
      deviceMemory?: number;
      hardwareConcurrency?: number;
      connection?: NetworkInformationLike;
    };

    const memory = nav.deviceMemory ?? 4;
    const cores = nav.hardwareConcurrency ?? 4;
    const saveData = nav.connection?.saveData ?? false;
    const slowNet = /(^|-)2g|slow-2g/.test(nav.connection?.effectiveType ?? '');

    let next: DeviceTier = 'high';
    if (saveData || slowNet || memory <= 2 || cores <= 2) next = 'low';
    else if (memory <= 4 || cores <= 4 || coarsePointer) next = 'medium';

    setTier(next);
  }, [coarsePointer]);

  // Reduced motion forces the lightest path.
  if (reducedMotion) return 'low';
  return tier;
}
