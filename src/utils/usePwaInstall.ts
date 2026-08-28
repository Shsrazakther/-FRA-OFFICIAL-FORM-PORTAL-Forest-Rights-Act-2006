import { useState, useEffect } from 'react';

export interface PwaInstallState {
  isInstallable: boolean;
  isInstalled: boolean;
  isIframe: boolean;
  platform: 'android' | 'ios' | 'desktop' | 'other';
  triggerInstall: () => Promise<boolean>;
  openInNewTab: () => void;
}

let deferredPrompt: any = null;

export function usePwaInstall(): PwaInstallState {
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [platform, setPlatform] = useState<'android' | 'ios' | 'desktop' | 'other'>('desktop');
  const [isIframe, setIsIframe] = useState(false);

  useEffect(() => {
    // 1. Detect if running inside an iframe
    try {
      setIsIframe(window.self !== window.top);
    } catch (e) {
      setIsIframe(true);
    }

    // 2. Detect platform
    const ua = navigator.userAgent || '';
    if (/android/i.test(ua)) {
      setPlatform('android');
    } else if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      setPlatform('ios');
    } else if (/Windows|Macintosh|Linux/i.test(ua)) {
      setPlatform('desktop');
    } else {
      setPlatform('other');
    }

    // 3. Detect if already running as installed PWA
    const isStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (navigator as any).standalone === true ||
      document.referrer.includes('android-app://');

    if (isStandalone) {
      setIsInstalled(true);
    }

    // 4. Capture beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      deferredPrompt = null;
      setIsInstallable(false);
      setIsInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // If deferredPrompt was already captured globally
    if (deferredPrompt) {
      setIsInstallable(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const triggerInstall = async (): Promise<boolean> => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choiceResult = await deferredPrompt.userChoice;
        if (choiceResult.outcome === 'accepted') {
          deferredPrompt = null;
          setIsInstallable(false);
          setIsInstalled(true);
          return true;
        }
      } catch (err) {
        console.warn('Install prompt error:', err);
      }
    }
    return false;
  };

  const openInNewTab = () => {
    try {
      window.open(window.location.href, '_blank');
    } catch (e) {
      window.location.href = window.location.href;
    }
  };

  return {
    isInstallable,
    isInstalled,
    isIframe,
    platform,
    triggerInstall,
    openInNewTab
  };
}
