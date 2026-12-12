import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { HOURS, HOURS_EN, toBn } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';
import { getLenis } from '@/lib/lenis';

/**
 * Live studio status pill for the hero. Tangail local time in the
 * Asia/Dhaka timezone, open state from the hours already published
 * in the footer (every day 9am to 9pm). Nothing is invented: the
 * clock is real and the hours come from constants.
 */
export function StudioStatus() {
  const { t, lang } = useLanguage();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const open = hour >= 9 && hour < 21;

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const meridiem = hour < 12 ? t('সকাল', 'AM') : hour < 17 ? t('দুপুর', 'PM') : t('রাত', 'PM');
  const clock =
    lang === 'bn'
      ? `${meridiem} ${toBn(hour12)}:${toBn(minute)}`
      : `${hour12}:${minute} ${meridiem}`;

  return (
    <p
      className="inline-flex min-h-[44px] flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-navy-900/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-card backdrop-blur-sm dark:border-white/20 dark:bg-navy-900/70 dark:text-white"
      aria-live="off"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${open ? 'status-dot-open bg-aqua-500' : 'bg-slate-400'}`}
      />
      <span>
        {t('টাঙ্গাইল', 'Tangail')} · {clock}
      </span>
      <span aria-hidden="true" className="text-navy-900/35 dark:text-white/35">
        |
      </span>
      <span className={open ? 'text-aqua-700 dark:text-aqua-300' : undefined}>
        {open
          ? t('স্টুডিও এখন খোলা', 'Studio open now')
          : t('স্টুডিও এখন বন্ধ, সকাল ৯টায় খুলবে', 'Studio closed, opens at 9am')}
      </span>
      <span aria-hidden="true" className="hidden text-navy-900/35 dark:text-white/35 sm:inline">
        |
      </span>
      <span className="hidden text-navy-900/70 dark:text-slate-300 sm:inline">{t(HOURS, HOURS_EN)}</span>
    </p>
  );
}

/**
 * Back to top, bottom left so it never collides with the WhatsApp
 * float on the right. Appears after real scrolling, uses Lenis when
 * it is running, instant for reduced motion.
 */
export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      setVisible(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduced });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t('উপরে ফিরে যান', 'Back to top')}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`back-to-top fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-navy-900 shadow-lift backdrop-blur-sm hover:bg-aqua-400 hover:text-navy-950 active:scale-95 dark:border-white/15 dark:bg-navy-900/90 dark:text-white ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={21} aria-hidden="true" />
    </button>
  );
}
