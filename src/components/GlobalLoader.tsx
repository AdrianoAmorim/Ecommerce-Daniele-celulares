import React from 'react';
import { useLoading } from '../context/LoadingContext';
import { Loader2 } from 'lucide-react';

export function GlobalLoader() {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
        <p className="text-slate-900 font-bold text-lg">Processando...</p>
      </div>
    </div>
  );
}
