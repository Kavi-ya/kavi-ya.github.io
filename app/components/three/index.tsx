'use client';

import dynamic from 'next/dynamic';

// three.js code is split out of the main bundle and loaded on the client only.
export const CyberCoreScene = dynamic(() => import('./CyberCoreScene'), { ssr: false, loading: () => null });
export const NetworkGlobeScene = dynamic(() => import('./NetworkGlobeScene'), { ssr: false, loading: () => null });
export const DataTunnelScene = dynamic(() => import('./DataTunnelScene'), { ssr: false, loading: () => null });
export const EncryptionLockScene = dynamic(() => import('./EncryptionLockScene'), { ssr: false, loading: () => null });
