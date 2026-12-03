import { useState } from 'react';

/** One-time WebGL capability probe. */
export function useWebGLSupport(): boolean {
  const [supported] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      // Release resources immediately.
      const lose = (gl as WebGLRenderingContext | null)?.getExtension?.('WEBGL_lose_context');
      lose?.loseContext();
      return Boolean(gl);
    } catch {
      return false;
    }
  });
  return supported;
}
