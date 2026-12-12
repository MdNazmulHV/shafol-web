import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import Reveal from './Reveal';
import { ELS_URL } from './ElsShowcase';
import { DEMOS, type Demo } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Real-sites marquee (ELS committee style, mixed with the events pause
 * button): the one real site first, then the twenty-seven live demo sites, in a
 * single row that scrolls left forever at a constant speed, about one
 * card every 7.5 seconds. The track is duplicated so the loop is
 * seamless, and cards bleed off both edges of the viewport. Hovering
 * or the pause button freezes it. Every card is a link to the live
 * site. Demos are labelled as demos, never as official sites of the
 * businesses.
 */
export default function RealSitesStrip() {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);

  const elsCard = (key: string) => (
    <a
      key={key}
      href={ELS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="demo-tilt relative w-[340px] shrink-0 overflow-hidden rounded-3xl border-2 border-navy-900 bg-white dark:border-aqua-400 dark:bg-navy-900 sm:w-[460px]"
      aria-label={t('English Language Society-র লাইভ ওয়েবসাইট খুলুন', 'Open the live English Language Society website')}
    >
      <span className="absolute left-4 top-4 z-10 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white dark:bg-aqua-400 dark:text-navy-950">
        {t('আসল লাইভ প্রজেক্ট · ELS MBSTU', 'REAL LIVE PROJECT · ELS MBSTU')}
      </span>
      <picture>
        <source srcSet="/els-homepage.webp" type="image/webp" />
        <img
          src="/els-homepage.jpg"
          alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
          width={1400}
          height={990}
          loading="lazy"
          className="block h-auto w-full"
        />
      </picture>
    </a>
  );

  const demoCard = (d: Demo, key: string, i: number) => (
    <a
      key={key}
      href={d.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`demo-tilt relative shrink-0 overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900 ${
        i % 4 === 1 ? 'w-[300px] sm:w-[440px]' : i % 4 === 3 ? 'w-[260px] sm:w-[300px]' : 'w-[300px] sm:w-[360px]'
      } ${i % 2 === 1 ? 'sm:translate-y-6' : ''}`}
      aria-label={t(`${d.name}-এর ডেমো ওয়েবসাইট খুলুন`, `Open the ${d.name} demo website`)}
    >
      <span className="absolute bottom-4 left-4 z-10 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-navy-900 shadow-card backdrop-blur">
        <span className="text-aqua-600">{t('ডেমো', 'DEMO')}</span>
        {' · '}
        {d.name}
      </span>
      <img
        src={d.shot}
        alt={t(d.shotAltBn, d.shotAltEn)}
        width={1400}
        height={990}
        loading="lazy"
        className="block h-auto w-full"
      />
    </a>
  );

  return (
    <section className="border-b border-slate-200 bg-slate-50 py-12 dark:border-white/10 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white md:text-3xl">
                {t('আসল সাইট আর লাইভ ডেমো', 'Real sites and live demos')}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-[#697C8A] dark:text-slate-400">
                {t('১টি আসল লাইভ প্রজেক্ট, ২৭টি ডেমো ওয়েবসাইট। প্রতিটিতে ক্লিক করে লাইভ দেখুন।', '1 real live project, 27 demo websites. Click any frame to see it live.')}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? t('স্ক্রল চালান', 'Play scrolling') : t('স্ক্রল থামান', 'Pause scrolling')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-600 active:scale-95 dark:border-white/20 dark:bg-navy-900 dark:text-white"
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
                {paused ? t('চালান', 'Play') : t('থামান', 'Pause')}
              </button>
              <Link
                to="/work"
                className="group inline-flex items-center gap-1.5 text-base font-bold text-aqua-700 hover:text-aqua-600 dark:text-aqua-300"
              >
                {t('সব কাজ দেখুন', 'See all work')}
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={150}>
        <div className={`marquee mt-8 overflow-hidden pb-10 pt-3 ${paused ? 'marquee-paused' : ''}`}>
          <div className="marquee-track flex w-max gap-4 pr-4">
            {elsCard('els-a')}
            {DEMOS.map((d, i) => demoCard(d, `a-${d.name}`, i))}
            {/* Duplicated copy for the seamless loop; hidden from screen readers. */}
            <div aria-hidden="true" className="contents">
              {elsCard('els-b')}
              {DEMOS.map((d, i) => demoCard(d, `b-${d.name}`, i))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
