import { useContext } from 'react';
import { MascotContext } from './mascotContext';

export function useMascot() {
  const ctx = useContext(MascotContext);
  if (!ctx) throw new Error('useMascot must be used inside <MascotProvider>');
  return ctx;
}