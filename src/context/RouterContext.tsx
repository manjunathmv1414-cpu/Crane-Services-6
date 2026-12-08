import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

interface RouterContextValue {
  path: string;
  quotePrefillService: string;
  navigate: (to: string, options?: { prefillService?: string; scrollToId?: string }) => void;
  setPageMeta: (title: string, description: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  if (!raw || raw === '/') return '/';
  const cleaned = raw.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [quotePrefillService, setQuotePrefillService] = useState<string>('');

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { prefillService?: string; scrollToId?: string }) => {
      if (options?.prefillService !== undefined) {
        setQuotePrefillService(options.prefillService);
      }
      const normalized = normalizePath(to);
      if (normalized !== path) {
        window.history.pushState({}, '', normalized);
        setPath(normalized);
      }
      if (options?.scrollToId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.scrollToId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [path]
  );

  const setPageMeta = useCallback((title: string, description: string) => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);
  }, []);

  return (
    <RouterContext.Provider value={{ path, quotePrefillService, navigate, setPageMeta }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export function usePageMeta(title: string, description: string) {
  const { setPageMeta } = useRouter();
  useEffect(() => {
    setPageMeta(title, description);
  }, [title, description, setPageMeta]);
}
