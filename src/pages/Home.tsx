import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  FileCheck2,
  FolderKanban,
  Layers,
  Mail,
  MessageCircle,
  MessagesSquare,
  Minus,
  MonitorSmartphone,
  Pause,
  Play,
  Plus,
  Smartphone,
  User,
} from 'lucide-react';
import CountUp from '@/components/CountUp';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import RealSitesStrip from '@/components/RealSitesStrip';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { StudioStatus } from '@/components/InteractiveChrome';
import { getLenis } from '@/lib/lenis';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

/* Restored backup homepage (checkpoint b82caf3) with the kept SHAFOL 2.0
   sections from the user screenshots inserted after DemoSamples:
   Interactive Website Explorer, Our Approach, Why Shafol, Pricing
   Preview, FAQ and Start a Project brief builder. The old pricing
   teaser was removed because the kept Pricing Preview replaces it.
   Footer stays the 2.0 footer. */

function SectionHead({
  titleBn,
  titleEn,
  subBn,
  subEn,
  children,
}: {
  titleBn: string;
  titleEn: string;
  subBn?: string;
  subEn?: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-8">
        <h2 className="text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-[2.6rem] md:leading-[1.25]">
          {t(titleBn, titleEn)}
        </h2>
        {subBn && subEn && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#697C8A] dark:text-slate-300">
            {t(subBn, subEn)}
          </p>
        )}
      </Reveal>
      {children && (
        <Reveal delay={120} className="lg:col-span-4 lg:justify-self-end">
          {children}
        </Reveal>
      )}
    </div>
  );
}


/**
 * Magnetic hover for the hero buttons. Fine pointers only, a few
 * pixels toward the cursor, spring back on leave. Transform only,
 * the button itself keeps its own hover and press states.
 */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  const onMove = (e: ReactPointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 12;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
    el.classList.add('is-pulled');
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-pulled');
    el.style.transform = '';
  };

  return (
    <span ref={ref} className="magnetic" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}

/**
 * The 300-unit data field. Every dot is one sampled business:
 * 249 aqua units had no website, 51 pale units had one. Dots light
 * up in a wave when the field scrolls into view, once. Reduced
 * motion shows the final field immediately. Graphics carry the
 * finding, the label beside it stays one line.
 */
function DataField() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={t(
        '৩০০টি ব্যবসার মধ্যে ২৪৯টির ওয়েবসাইট নেই, ৫১টির আছে',
        '249 of 300 sampled businesses had no website, 51 had one',
      )}
      className="grid grid-cols-[repeat(20,1fr)] gap-[5px] sm:gap-[7px]"
    >
      {Array.from({ length: 300 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`data-dot aspect-square rounded-[3px] ${
            i < 249
              ? 'bg-aqua-500 dark:bg-aqua-400'
              : 'bg-slate-200 dark:bg-white/15'
          } ${visible ? 'data-dot-on' : ''}`}
          style={{ transitionDelay: visible ? `${Math.min(i * 4, 1100)}ms` : '0ms' }}
        />
      ))}
    </div>
  );
}

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'আপনার ব্র্যান্ডের নাম আর কী বিক্রি করেন, শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Just message your brand name and what you sell, to 01521-749687.' },
  },
  {
    icon: Smartphone,
    bn: { title: 'কথা বলে ডিজাইন ঠিক করি', desc: 'ব্র্যান্ডের নাম, পণ্য আর পছন্দের রং জানান, আমরা একসাথে ডিজাইন ঠিক করব।' },
    en: { title: 'We agree the design together', desc: 'Tell us the brand name, products and your favourite colours, and we will settle the design together.' },
  },
  {
    icon: BadgeCheck,
    bn: { title: 'ওয়েবসাইট বানিয়ে দিই', desc: 'প্যাকেজ বেছে নিলেই কাজ শুরু। দাম আগেই জানিয়ে দেওয়া হবে, পরে কোনো লুকানো খরচ নেই।' },
    en: { title: 'We build the website', desc: 'Work starts once you pick a package. The price is told upfront, with no hidden cost later.' },
  },
];

const EXPLORER = [
  {
    id: 'intro',
    icon: User,
    bn: 'Introduction',
    en: 'Introduction',
    descBn: 'আপনি কে এবং কী কাজ করেন, তার একটি সংক্ষিপ্ত পরিচয়।',
    descEn: 'A concise introduction that tells visitors who you are and what you do.',
    exBn: 'নাম, পেশা আর এক লাইনে আপনার কাজের পরিচয়, সাথে যোগাযোগের বোতাম।',
    exEn: 'Your name, profession and a one line introduction, with a contact button.',
  },
  {
    id: 'about',
    icon: BookOpen,
    bn: 'About',
    en: 'About',
    descBn: 'আপনার পরিচয়, শিক্ষা, অভিজ্ঞতা ও কাজের পথচলা।',
    descEn: 'Your background, story, education, and professional journey.',
    exBn: 'কোথা থেকে শুরু, এখন কী করেন, আর কোন দিকে এগোচ্ছেন, সংক্ষেপে লেখা।',
    exEn: 'Where you started, what you do now, and where you are heading, in short.',
  },
  {
    id: 'skills',
    icon: Layers,
    bn: 'Skills',
    en: 'Skills',
    descBn: 'আপনার দক্ষতা ও বিশেষজ্ঞতার ক্ষেত্রগুলো।',
    descEn: 'Your areas of expertise and key capabilities.',
    exBn: 'মূল দক্ষতাগুলো পরিষ্কার তালিকায়, যাতে এক নজরে বোঝা যায় আপনি কী পারেন।',
    exEn: 'Your core skills in a clear list, so visitors see your strengths at a glance.',
  },
  {
    id: 'experience',
    icon: Briefcase,
    bn: 'Experience',
    en: 'Experience',
    descBn: 'আপনার কাজের অভিজ্ঞতা ও পূর্ববর্তী দায়িত্ব।',
    descEn: 'Your professional experience and previous roles.',
    exBn: 'পদ, প্রতিষ্ঠান আর সময়কাল অনুযায়ী সাজানো কাজের ইতিহাস।',
    exEn: 'Your work history arranged by role, organization and period.',
  },
  {
    id: 'projects',
    icon: FolderKanban,
    bn: 'Projects',
    en: 'Projects',
    descBn: 'আপনার দক্ষতা ও কাজের নমুনা হিসেবে নির্বাচিত প্রজেক্ট।',
    descEn: 'Selected work that demonstrates your capabilities.',
    exBn: 'প্রতিটি প্রজেক্টের ছবি, সংক্ষিপ্ত বিবরণ আর লাইভ লিংক।',
    exEn: 'A preview, short description and live link for each project.',
  },
  {
    id: 'achievements',
    icon: Award,
    bn: 'Achievements',
    en: 'Achievements',
    descBn: 'আপনার অর্জন, সার্টিফিকেট ও স্বীকৃতি।',
    descEn: 'Your certifications, accomplishments, and recognitions.',
    exBn: 'সার্টিফিকেট, পুরস্কার আর গুরুত্বপূর্ণ অর্জন এক জায়গায়।',
    exEn: 'Certificates, awards and notable accomplishments in one place.',
  },
  {
    id: 'contact',
    icon: Mail,
    bn: 'Contact',
    en: 'Contact',
    descBn: 'আপনার সঙ্গে যোগাযোগ করার সহজ মাধ্যম।',
    descEn: 'Simple and accessible ways for people to contact you.',
    exBn: 'WhatsApp, ইমেইল আর সোশ্যাল লিংক, এক ক্লিকেই যোগাযোগ।',
    exEn: 'WhatsApp, email and social links, reachable in one click.',
  },
] as const;

function ExplorerPreview({ activeId }: { activeId: string }) {
  const { t } = useLanguage();
  const bar = 'rounded bg-slate-200 dark:bg-white/15';
  return (
    <div key={activeId} className="explorer-in p-6 md:p-8" aria-hidden="true">
      {activeId === 'intro' && (
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-aqua-600 dark:text-aqua-300">{t('হ্যালো, আমি', 'HELLO, I AM')}</p>
          <p className="mt-2 text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">{t('আপনার নাম', 'Your Name')}</p>
          <p className="mt-2 text-[#697C8A] dark:text-slate-300">{t('আপনার পেশা ও কাজের সংক্ষিপ্ত পরিচয়', 'Your profession and a short line about your work')}</p>
          <div className="mt-6 flex gap-3">
            <span className="rounded-xl bg-aqua-400 px-5 py-2.5 text-sm font-bold text-navy-950">{t('কাজ দেখুন', 'View Work')}</span>
            <span className="rounded-xl border border-navy-900/25 px-5 py-2.5 text-sm font-bold text-navy-900 dark:border-white/30 dark:text-white">{t('যোগাযোগ', 'Contact')}</span>
          </div>
        </div>
      )}
      {activeId === 'about' && (
        <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF7F7] text-3xl font-bold text-aqua-600 dark:bg-aqua-400/15 dark:text-aqua-300">
            {t('নাম', 'YN')}
          </span>
          <div className="space-y-2.5">
            <div className={`${bar} h-3.5 w-11/12`} />
            <div className={`${bar} h-3.5 w-full`} />
            <div className={`${bar} h-3.5 w-4/5`} />
            <div className={`${bar} h-3.5 w-3/5`} />
          </div>
        </div>
      )}
      {activeId === 'skills' && (
        <div className="flex flex-wrap gap-2.5">
          {(t('ডিজাইন,ডেভেলপমেন্ট,মার্কেটিং,কনটেন্ট,যোগাযোগ,পরিকল্পনা', 'Design,Development,Marketing,Content,Communication,Planning')).split(',').map((s) => (
            <span key={s} className="rounded-full border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-2 text-sm font-semibold text-navy-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
              {s}
            </span>
          ))}
        </div>
      )}
      {activeId === 'experience' && (
        <div className="space-y-5 border-l-2 border-[#E5EFF1] pl-6 dark:border-white/10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-aqua-400" />
              <div className={`${bar} h-3.5 ${i === 0 ? 'w-2/5' : i === 1 ? 'w-1/2' : 'w-1/3'}`} />
              <div className={`${bar} mt-2 h-3 w-3/5 opacity-70`} />
            </div>
          ))}
        </div>
      )}
      {activeId === 'projects' && (
        <div className="grid grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-[#E5EFF1] dark:border-white/10">
              <div className="flex aspect-[16/10] items-center justify-center bg-[#EAF7F7] text-sm font-bold text-aqua-600 dark:bg-aqua-400/10 dark:text-aqua-300">
                {t('প্রজেক্ট', 'Project')} {i + 1}
              </div>
              <div className="space-y-2 p-3">
                <div className={`${bar} h-3 w-3/4`} />
                <div className={`${bar} h-3 w-1/2 opacity-70`} />
              </div>
            </div>
          ))}
        </div>
      )}
      {activeId === 'achievements' && (
        <ul className="space-y-3">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <Award size={19} className="shrink-0 text-aqua-600 dark:text-aqua-300" />
              <span className={`${bar} h-3.5 ${i === 0 ? 'w-1/2' : i === 1 ? 'w-2/5' : 'w-3/5'}`} />
            </li>
          ))}
        </ul>
      )}
      {activeId === 'contact' && (
        <div className="space-y-3">
          <span className="flex items-center gap-3 rounded-xl bg-aqua-400 px-5 py-3.5 font-bold text-navy-950">
            <MessageCircle size={19} /> WhatsApp
          </span>
          <span className="flex items-center gap-3 rounded-xl border border-[#E5EFF1] px-5 py-3.5 font-bold text-navy-900 dark:border-white/10 dark:text-white">
            <Mail size={19} className="text-aqua-600 dark:text-aqua-300" /> {t('ইমেইল করুন', 'Send an email')}
          </span>
        </div>
      )}
    </div>
  );
}

function WebsiteExplorer() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const item = EXPLORER[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    let next = active;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % EXPLORER.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + EXPLORER.length) % EXPLORER.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = EXPLORER.length - 1;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="border-t border-[#E5EFF1] bg-white py-20 transition-colors dark:border-white/10 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          titleBn="আপনার ওয়েবসাইটে কী কী থাকতে পারে?"
          titleEn="What Could Your Website Include?"
          subBn="আপনার প্রয়োজন অনুযায়ী একটি ওয়েবসাইটে কী কী অংশ থাকতে পারে, দেখে নিন।"
          subEn="Explore the different sections that can make your website useful, informative, and personal to your goals."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div
              role="tablist"
              aria-label={t('ওয়েবসাইটের অংশসমূহ', 'Website sections')}
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1"
            >
              {EXPLORER.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`explorer-tab-${s.id}`}
                    aria-selected={selected}
                    aria-controls="explorer-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => {
                      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(i);
                    }}
                    className={`flex min-h-[52px] items-center gap-3 rounded-2xl border px-4 py-3 text-left font-bold transition active:scale-[0.98] ${
                      selected
                        ? 'border-aqua-400 bg-[#EAF7F7] text-navy-900 dark:bg-aqua-400/15 dark:text-white'
                        : 'border-[#E5EFF1] bg-white text-navy-900/70 hover:border-aqua-300 hover:text-navy-900 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <span className={`font-display text-sm font-bold tabular-nums ${selected ? 'text-aqua-600 dark:text-aqua-300' : 'text-[#697C8A]/70'}`} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <s.icon size={19} aria-hidden="true" className={selected ? 'text-aqua-600 dark:text-aqua-300' : 'text-[#697C8A]'} />
                    {t(s.bn, s.en)}
                  </button>
                );
              })}
            </div>
            <div className="mt-6 border-l-2 border-aqua-400 pl-4" aria-live="polite">
              <p className="text-lg font-semibold leading-relaxed text-navy-900 dark:text-white">{t(item.descBn, item.descEn)}</p>
              <p className="mt-1.5 leading-relaxed text-[#697C8A] dark:text-slate-300">{t(item.exBn, item.exEn)}</p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] border border-[#E5EFF1] bg-white shadow-lift dark:border-white/10 dark:bg-navy-900">
              <div className="flex items-center gap-3 border-b border-[#E5EFF1] bg-[#F4FAFB] px-4 py-2.5 dark:border-white/10 dark:bg-navy-950/60">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
                </span>
                <span className="truncate rounded-md bg-white px-3 py-1 text-xs font-medium text-[#697C8A] dark:bg-white/10 dark:text-slate-300">
                  {t('আপনার-নাম.com', 'your-name.com')}
                </span>
                <span className="ml-auto hidden max-w-[55%] truncate text-xs font-bold text-aqua-600 dark:text-aqua-300 sm:block">
                  {String(active + 1).padStart(2, '0')} · {t(item.bn, item.en)} · {t('উদ্দেশ্য: ', 'Purpose: ')}{t(item.descBn, item.descEn)}
                </span>
              </div>
              <div
                role="tabpanel"
                id="explorer-panel"
                aria-labelledby={`explorer-tab-${item.id}`}
                className="min-h-[280px] bg-white dark:bg-navy-900 md:min-h-[320px]"
              >
                <ExplorerPreview activeId={item.id} />
              </div>
            </div>
            <div className="mt-5 flex gap-2" aria-hidden="true">
              {EXPLORER.map((s, i) => (
                <span
                  key={s.id}
                  className={`explorer-segment h-1.5 flex-1 rounded-full ${
                    i === active ? 'bg-aqua-400' : i < active ? 'bg-aqua-400/40' : 'bg-slate-200 dark:bg-white/15'
                  }`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= 05 · OUR APPROACH ================= */

const STAGES = [
  {
    num: '01',
    bn: 'Discover',
    en: 'Discover',
    titleBn: 'আপনার প্রয়োজন বুঝে নিই',
    titleEn: 'Understanding your needs',
    descBn: 'আপনার লক্ষ্য, Audience, প্রয়োজন ও প্রত্যাশা বুঝে নিই।',
    descEn: 'We understand your goals, audience, requirements, and expectations.',
  },
  {
    num: '02',
    bn: 'Plan',
    en: 'Plan',
    titleBn: 'কাঠামো ও পরিধি ঠিক করি',
    titleEn: 'Defining structure and scope',
    descBn: 'ওয়েবসাইটের কাঠামো, কনটেন্ট, ফিচার ও কাজের পরিধি নির্ধারণ করি।',
    descEn: 'We define the website structure, content, features, and project scope.',
  },
  {
    num: '03',
    bn: 'Design & Develop',
    en: 'Design & Develop',
    titleBn: 'ডিজাইন ও তৈরি',
    titleEn: 'Designing and building',
    descBn: 'নির্ধারিত পরিকল্পনা অনুযায়ী ওয়েবসাইট ডিজাইন ও ডেভেলপ করি।',
    descEn: 'We design and build the website according to the agreed direction.',
  },
  {
    num: '04',
    bn: 'Review & Launch',
    en: 'Review & Launch',
    titleBn: 'পরীক্ষা করে প্রকাশ',
    titleEn: 'Reviewing and launching',
    descBn: 'ওয়েবসাইট পরীক্ষা, প্রয়োজনীয় সংশোধন ও প্রকাশের প্রস্তুতি সম্পন্ন করি।',
    descEn: 'We review, test, refine, and prepare the website for launch.',
  },
] as const;

function Approach() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const stage = STAGES[active];
  return (
    <section id="process" className="border-t border-[#E5EFF1] bg-[#F4FAFB] py-20 transition-colors dark:border-white/10 dark:bg-[#0D1E35] md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          titleBn="প্রথম আলোচনা থেকে সম্পূর্ণ ওয়েবসাইট পর্যন্ত।"
          titleEn="From First Conversation to a Finished Website."
          subBn="প্রতিটি প্রজেক্ট শুরু হয় আপনার প্রয়োজন বোঝার মাধ্যমে। পরিকল্পনা, ডিজাইন ও ডেভেলপমেন্ট থেকে ওয়েবসাইট চালু করা পর্যন্ত প্রতিটি ধাপেই থাকে একটি সুস্পষ্ট প্রক্রিয়া।"
          subEn="Every project starts with understanding what you need. From planning and design to development and launch, each stage follows a clear process."
        />

        <Reveal className="mt-14">
          <div className="relative">
            <span className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[#E5EFF1] dark:bg-white/10 md:block" aria-hidden="true" />
            <span
              className="absolute left-0 top-6 hidden h-0.5 bg-aqua-400 transition-all duration-500 motion-reduce:transition-none md:block"
              style={{ width: `${(active / (STAGES.length - 1)) * 100}%` }}
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 gap-4 md:grid-cols-4" role="tablist" aria-label={t('কাজের ধাপসমূহ', 'Project stages')}>
              {STAGES.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.num}
                    type="button"
                    role="tab"
                    id={`stage-tab-${s.num}`}
                    aria-selected={selected}
                    aria-controls="stage-panel"
                    onClick={() => setActive(i)}
                    className="group flex flex-col items-start text-left md:items-center md:text-center"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold transition active:scale-95 ${
                        selected
                          ? 'border-aqua-400 bg-aqua-400 text-navy-950'
                          : 'border-[#E5EFF1] bg-white text-navy-900/60 group-hover:border-aqua-300 group-hover:text-navy-900 dark:border-white/15 dark:bg-navy-900 dark:text-slate-300'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span className={`mt-3 font-bold ${selected ? 'text-navy-900 dark:text-white' : 'text-navy-900/60 dark:text-slate-400'}`}>
                      {t(s.bn, s.en)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id="stage-panel"
            aria-labelledby={`stage-tab-${stage.num}`}
            className="mt-10 rounded-[24px] border border-[#E5EFF1] bg-white p-7 shadow-card dark:border-white/10 dark:bg-navy-900 md:p-10"
          >
            <div key={stage.num} className="hero-showcase-in grid gap-4 md:grid-cols-12 md:items-center">
              <p className="font-display text-7xl font-bold tabular-nums text-aqua-400/60 md:col-span-2">{stage.num}</p>
              <div className="md:col-span-10">
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white">{t(stage.titleBn, stage.titleEn)}</h3>
                <p className="mt-2 max-w-2xl text-lg leading-relaxed text-[#697C8A] dark:text-slate-300">{t(stage.descBn, stage.descEn)}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 06 · WHY SHAFOL ================= */

const PRINCIPLES = [
  {
    icon: Compass,
    bn: 'Purpose-led Design',
    en: 'Purpose-led Design',
    descBn: 'আপনার প্রয়োজন ও লক্ষ্য অনুযায়ী ডিজাইন।',
    descEn: 'Designed around your actual requirements and objectives.',
  },
  {
    icon: MonitorSmartphone,
    bn: 'Responsive Experience',
    en: 'Responsive Experience',
    descBn: 'মোবাইল, ট্যাবলেট ও কম্পিউটারে ব্যবহার উপযোগী অভিজ্ঞতা।',
    descEn: 'Designed to work across mobile, tablet, and desktop.',
  },
  {
    icon: MessagesSquare,
    bn: 'Clear Communication',
    en: 'Clear Communication',
    descBn: 'প্রজেক্টের প্রতিটি ধাপে পরিষ্কার যোগাযোগ।',
    descEn: 'Clear discussions and updates throughout the project.',
  },
  {
    icon: FileCheck2,
    bn: 'Transparent Scope',
    en: 'Transparent Scope',
    descBn: 'কাজ শুরুর আগেই কাজের পরিধি, সময়সীমা ও মূল্য নির্ধারণ।',
    descEn: 'Defined deliverables, timelines, and costs before development begins.',
  },
] as const;

function WhyShafol() {
  const { t } = useLanguage();
  return (
    <section className="border-t border-[#E5EFF1] bg-white py-20 transition-colors dark:border-white/10 dark:bg-navy-950 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-[2.6rem] md:leading-[1.25]">
              {t('পরিকল্পিত কাজ, পরিষ্কার সমঝোতা।', 'Thoughtful Work. Clear Expectations.')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#697C8A] dark:text-slate-300">
              {t(
                'আমরা বিশ্বাস করি, ভালো একটি ওয়েবসাইট তৈরির শুরু হয় তার উদ্দেশ্য বোঝার মাধ্যমে। তাই আমাদের গুরুত্ব থাকে পরিষ্কার যোগাযোগ, পরিকল্পিত ডিজাইন ও যত্নসহকারে ডেভেলপমেন্টের ওপর।',
                'We believe a good website starts with understanding the purpose behind it. Our focus is on clear communication, thoughtful design, and carefully executed development.',
              )}
            </p>
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.en} delay={i * 80}>
              <div className="flex gap-5 border-t border-[#E5EFF1] py-7 first:border-t-0 first:pt-0 dark:border-white/10 lg:first:border-t lg:first:pt-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7F7] text-aqua-600 dark:bg-aqua-400/15 dark:text-aqua-300">
                  <p.icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-navy-900 dark:text-white">{t(p.bn, p.en)}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#697C8A] dark:text-slate-300">{t(p.descBn, p.descEn)}</p>
                </div>
                <span className="font-display ml-auto hidden text-sm font-bold text-aqua-600/60 dark:text-aqua-300/60 sm:block">
                  0{i + 1}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= 07 · PRICING PREVIEW ================= */

const PACKAGES = [
  {
    name: 'Essential Website',
    price: 3999,
    descBn: 'Personal Portfolio ও সাধারণ ওয়েবসাইটের জন্য।',
    descEn: 'For personal portfolios and simple websites with clearly defined requirements.',
    pointsBn: ['পরিচয়, দক্ষতা ও কাজের অংশ', 'মোবাইল উপযোগী ডিজাইন', 'যোগাযোগের লিংক'],
    pointsEn: ['Introduction, skills and work sections', 'Mobile friendly design', 'Contact links'],
    featured: false,
  },
  {
    name: 'Professional Website',
    price: 6999,
    descBn: 'বহু পেজের Personal, Professional ও Business Website-এর জন্য।',
    descEn: 'For multi-page personal, professional, and business websites.',
    pointsBn: ['একাধিক পেজ ও বিস্তারিত অংশ', 'সেবা, প্রজেক্ট ও অভিজ্ঞতার জায়গা', 'জিজ্ঞাসার ফর্ম ও যোগাযোগ'],
    pointsEn: ['Multiple pages and detailed sections', 'Room for services, projects and experience', 'Enquiry form and contact'],
    featured: true,
  },
  {
    name: 'Custom Website',
    price: 9999,
    descBn: 'Advanced Features, E-commerce ও বিশেষ প্রয়োজনের ওয়েবসাইটের জন্য।',
    descEn: 'For projects requiring advanced functionality, e-commerce, or tailored solutions.',
    pointsBn: ['বিশেষ ফিচার ও কাঠামো', 'E-commerce ও ক্যাটালগ', 'প্রয়োজন অনুযায়ী পরিকল্পনা'],
    pointsEn: ['Special features and structure', 'E-commerce and catalogue', 'Planned around your requirements'],
    featured: false,
  },
] as const;

function PricingPreview() {
  const { t, price, num } = useLanguage();
  return (
    <section className="border-t border-[#E5EFF1] bg-[#F4FAFB] py-20 transition-colors dark:border-white/10 dark:bg-[#0D1E35] md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          titleBn="কাজের পরিধি অনুযায়ী স্পষ্ট মূল্য।"
          titleEn="Clear Pricing. Defined Scope."
          subBn="প্রতিটি ওয়েবসাইটের প্রয়োজন আলাদা। পেজের সংখ্যা, ডিজাইনের জটিলতা ও প্রয়োজনীয় ফিচার অনুযায়ী প্রজেক্টের মূল্য নির্ধারণ করা হয়।"
          subEn="Every website has different requirements. Pricing depends on the number of pages, design complexity, and functionality needed for your project."
        >
          <Link to="/pricing" className="btn-outline inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-bold">
            {t('বিস্তারিত মূল্য দেখুন', 'View Detailed Pricing')}
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </SectionHead>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className={p.featured ? 'lg:-mt-4' : ''}>
              <article
                className={`card-hover relative flex h-full flex-col rounded-[24px] border p-7 md:p-8 ${
                  p.featured
                    ? 'border-aqua-400 bg-white shadow-lift dark:bg-navy-900'
                    : 'border-[#E5EFF1] bg-white dark:border-white/10 dark:bg-navy-900'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-950">
                    {t('বেশিরভাগ প্রজেক্টের জন্য', 'For most projects')}
                  </span>
                )}
                <h3 className="text-xl font-bold text-navy-900 dark:text-white">{p.name}</h3>
                <p className="font-display mt-4 text-5xl font-bold tabular-nums text-aqua-600 dark:text-aqua-300">{price(p.price)}</p>
                <p className="mt-1 text-sm font-semibold text-[#697C8A] dark:text-slate-400">
                  {t('থেকে শুরু, কাজের পরিধি অনুযায়ী', 'Starting point, by project scope')}
                </p>
                <p className="mt-4 leading-relaxed text-[#697C8A] dark:text-slate-300">{t(p.descBn, p.descEn)}</p>
                <ul className="mt-5 space-y-2.5">
                  {(t('bn', 'en') === 'bn' ? p.pointsBn : p.pointsEn).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-navy-900/85 dark:text-slate-200">
                      <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600 dark:text-aqua-300" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-bold ${
                    p.featured ? 'btn-aqua' : 'btn-outline'
                  }`}
                >
                  {t('বিস্তারিত দেখুন', 'See Details')}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-[#697C8A] dark:text-slate-300">
            {t(
              `ডোমেইন আপনার নিজের নামে থাকবে। দ্বিতীয় বছর থেকে ডোমেইন ও হোস্টিং রিনিউ বছরে ${num(1200)} টাকা থেকে, আগেই জানিয়ে দেওয়া হয়, কোনো লুকানো খরচ নেই। আপডেট ও রক্ষণাবেক্ষণ প্রয়োজন অনুযায়ী আলোচনা করে ঠিক করা যায়।`,
              'The domain stays in your own name. From the second year, domain and hosting renewal starts at Tk 1,200 a year, told upfront with no hidden cost. Updates and maintenance can be arranged by agreement.',
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 08 · FAQ ================= */

const FAQS = [
  {
    qBn: 'Shafol কী ধরনের ওয়েবসাইট তৈরি করে?',
    qEn: 'What types of websites does Shafol create?',
    aBn: 'আমরা Personal Portfolio, Professional, Business, Brand, Organization, E-commerce এবং Custom Website তৈরি করি।',
    aEn: 'We create personal portfolio, professional, business, brand, organization, e-commerce, and custom websites.',
  },
  {
    qBn: 'ওয়েবসাইট তৈরি করতে আমার কাছ থেকে কী কী তথ্য লাগবে?',
    qEn: 'What information do you need to build my website?',
    aBn: 'প্রথমে আপনার প্রয়োজন নিয়ে আলোচনা করি। প্রজেক্ট অনুযায়ী আপনার পরিচিতি, কনটেন্ট, ছবি, কাজের নমুনা, সার্ভিস ও যোগাযোগের তথ্য প্রয়োজন হতে পারে।',
    aEn: 'We first discuss your requirements. Depending on your project, we may need your introduction, content, images, projects, services, and contact information.',
  },
  {
    qBn: 'আমি কি ওয়েবসাইটে আমার CV ও প্রজেক্ট যুক্ত করতে পারব?',
    qEn: 'Can I include my CV and project portfolio?',
    aBn: 'হ্যাঁ। আপনার CV, অভিজ্ঞতা, দক্ষতা, নির্বাচিত প্রজেক্ট, অর্জন ও অন্যান্য প্রয়োজনীয় তথ্য যুক্ত করা যাবে।',
    aEn: 'Yes. A personal website can include your CV, experience, skills, selected projects, achievements, and other relevant information.',
  },
  {
    qBn: 'আমার ওয়েবসাইট কি মোবাইলে ভালোভাবে দেখা যাবে?',
    qEn: 'Will my website work on mobile devices?',
    aBn: 'আমরা মোবাইল, ট্যাবলেট ও কম্পিউটারের উপযোগী Responsive Website তৈরি করি।',
    aEn: 'We design responsive websites for mobile, tablet, and desktop screens.',
  },
  {
    qBn: 'একটি ওয়েবসাইট তৈরি করতে কত খরচ হয়?',
    qEn: 'How much does a website cost?',
    aBn: 'ওয়েবসাইটের ধরন, পেজের সংখ্যা, ডিজাইনের প্রয়োজন ও অতিরিক্ত ফিচারের ওপর খরচ নির্ভর করে। প্যাকেজ শুরু ৩,৯৯৯ টাকা থেকে, বিস্তারিত মূল্যের পেজে আছে।',
    aEn: 'The cost depends on the project type, number of pages, design requirements, and additional functionality. Packages start at Tk 3,999, with details on the Pricing page.',
  },
  {
    qBn: 'ওয়েবসাইট তৈরি করতে কত দিন সময় লাগে?',
    qEn: 'How long does website development take?',
    aBn: 'প্রজেক্টের কাজের পরিধি, প্রয়োজনীয় ফিচার ও কনটেন্টের প্রস্তুতির ওপর সময় নির্ভর করে। কাজ শুরুর আগেই সময়সীমা আলোচনা করে ঠিক করা হয়।',
    aEn: 'The timeline depends on the project scope, functionality, and availability of the required content. The timeline is agreed before work begins.',
  },
  {
    qBn: 'ওয়েবসাইট চালু হওয়ার পর কি পরিবর্তন করা যাবে?',
    qEn: 'Can my website be updated after launch?',
    aBn: 'হ্যাঁ। আপনার প্রয়োজন ও সার্ভিস চুক্তি অনুযায়ী ওয়েবসাইট আপডেট ও রক্ষণাবেক্ষণের ব্যবস্থা করা যাবে।',
    aEn: 'Yes. Updates and maintenance can be arranged according to your requirements and service agreement.',
  },
] as const;

function FaqSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  return (
    <section className="border-t border-[#E5EFF1] bg-white py-20 transition-colors dark:border-white/10 dark:bg-navy-950 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-[2.6rem] md:leading-[1.25]">
              {t('কাজ শুরুর আগে কিছু প্রয়োজনীয় তথ্য।', 'Things Worth Knowing Before You Start.')}
            </h2>
            <Link to="/faq" className="mt-6 inline-flex items-center gap-2 font-bold text-aqua-600 dark:text-aqua-300">
              {t('সব প্রশ্নোত্তর দেখুন', 'See all questions')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-8">
          <div className="divide-y divide-[#E5EFF1] rounded-[24px] border border-[#E5EFF1] bg-white dark:divide-white/10 dark:border-white/10 dark:bg-navy-900">
            {FAQS.map((f, i) => {
              const expanded = open === i;
              return (
                <div key={f.qEn}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={expanded}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(expanded ? -1 : i)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-lg font-bold text-navy-900 transition-colors hover:text-aqua-600 dark:text-white dark:hover:text-aqua-300"
                    >
                      {t(f.qBn, f.qEn)}
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                          expanded
                            ? 'border-aqua-400 bg-aqua-400 text-navy-950'
                            : 'border-[#E5EFF1] text-aqua-600 dark:border-white/15 dark:text-aqua-300'
                        }`}
                        aria-hidden="true"
                      >
                        {expanded ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!expanded}
                    className="px-6 pb-6 leading-relaxed text-[#697C8A] dark:text-slate-300"
                  >
                    {t(f.aBn, f.aEn)}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 09 · START A PROJECT ================= */

const SITE_TYPES = [
  { bn: 'Personal Portfolio', en: 'Personal Portfolio' },
  { bn: 'Professional Website', en: 'Professional Website' },
  { bn: 'Business & Brand', en: 'Business & Brand' },
  { bn: 'E-commerce', en: 'E-commerce' },
  { bn: 'Organization', en: 'Organization' },
  { bn: 'Landing Page', en: 'Landing Page' },
  { bn: 'অন্য কিছু', en: 'Other' },
] as const;

const BUDGETS = [
  { bn: '৫,০০০ টাকার মধ্যে', en: 'Under Tk 5,000' },
  { bn: '৫,০০০ থেকে ১০,০০০ টাকা', en: 'Tk 5,000 to 10,000' },
  { bn: '১০,০০০ টাকার বেশি', en: 'Above Tk 10,000' },
  { bn: 'এখনো ঠিক করিনি', en: 'Not sure yet' },
] as const;

function ProjectStarter() {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [typeIdx, setTypeIdx] = useState<number | null>(null);
  const [requirements, setRequirements] = useState('');
  const [budgetIdx, setBudgetIdx] = useState<number | null>(null);
  const [error, setError] = useState('');

  const typeLabel = typeIdx === null ? '' : lang === 'bn' ? SITE_TYPES[typeIdx].bn : SITE_TYPES[typeIdx].en;
  const budgetLabel =
    budgetIdx === null
      ? t('জানানো হয়নি', 'Not specified')
      : lang === 'bn'
        ? BUDGETS[budgetIdx].bn
        : BUDGETS[budgetIdx].en;

  const summary = t(
    `আসসালামু আলাইকুম, আমি একটি ওয়েবসাইট বানাতে চাই।\nওয়েবসাইটের ধরন: ${typeLabel}\nপ্রয়োজন: ${requirements.trim() || 'আলোচনা করে ঠিক করতে চাই'}\nআনুমানিক বাজেট: ${budgetLabel}`,
    `Hello, I would like a website built.\nWebsite type: ${typeLabel}\nRequirements: ${requirements.trim() || 'To be discussed'}\nEstimated budget: ${budgetLabel}`,
  );

  const next = () => {
    if (step === 0 && typeIdx === null) {
      setError(t('আগে ওয়েবসাইটের ধরন বেছে নিন।', 'Please choose a website type first.'));
      return;
    }
    setError('');
    setStep((s) => Math.min(s + 1, 3));
  };

  const chipClass = (selected: boolean) =>
    `min-h-[48px] rounded-full border px-5 py-2.5 font-semibold transition active:scale-[0.97] ${
      selected
        ? 'border-aqua-400 bg-aqua-400 text-navy-950'
        : 'border-[#E5EFF1] bg-white text-navy-900/80 hover:border-aqua-300 hover:text-navy-900 dark:border-white/15 dark:bg-navy-900 dark:text-slate-200'
    }`;

  const stepLabels = [
    t('ওয়েবসাইটের ধরন', 'Website Type'),
    t('আপনার প্রয়োজন', 'Project Requirements'),
    t('আনুমানিক বাজেট', 'Estimated Budget'),
    t('সারসংক্ষেপ', 'Summary'),
  ];

  return (
    <section id="start-project" className="border-t border-[#E5EFF1] bg-[#F4FAFB] py-20 transition-colors dark:border-white/10 dark:bg-[#0D1E35] md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-[2.6rem] md:leading-[1.25]">
            {t('ওয়েবসাইট তৈরির পরিকল্পনা করছেন?', 'Have a Website in Mind?')}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#697C8A] dark:text-slate-300">
            {t(
              'আপনার ওয়েবসাইটের ধারণা ও প্রয়োজন সম্পর্কে আমাদের জানান। সম্ভাব্য সমাধান, কাজের পরিধি ও পরবর্তী ধাপ নিয়ে আলোচনা করি।',
              'Tell us a little about your idea and requirements. We will discuss the possible approach, project scope, and next steps.',
            )}
          </p>
          <a
            href={waLink(t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-7 inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-bold"
          >
            <MessageCircle size={19} aria-hidden="true" />
            {t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}
          </a>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-[24px] border border-[#E5EFF1] bg-white p-6 shadow-card dark:border-white/10 dark:bg-navy-900 md:p-8">
            <ol className="flex flex-wrap gap-2" aria-label={t('প্রজেক্ট শুরুর ধাপ', 'Project starter steps')}>
              {stepLabels.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    disabled={i > step && !(i === 1 && typeIdx !== null)}
                    onClick={() => {
                      if (i < step) setStep(i);
                    }}
                    aria-current={i === step ? 'step' : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition ${
                      i === step
                        ? 'bg-aqua-400 text-navy-950'
                        : i < step
                          ? 'bg-[#EAF7F7] text-aqua-600 hover:bg-aqua-100 dark:bg-aqua-400/15 dark:text-aqua-300'
                          : 'bg-[#F4FAFB] text-[#697C8A] dark:bg-white/5 dark:text-slate-400'
                    }`}
                  >
                    {i + 1}. {label}
                  </button>
                </li>
              ))}
            </ol>

            <div className="mt-7 min-h-[190px]">
              {step === 0 && (
                <fieldset>
                  <legend className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('কী ধরনের ওয়েবসাইট চান?', 'What type of website do you need?')}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SITE_TYPES.map((s, i) => (
                      <button
                        key={s.en}
                        type="button"
                        aria-pressed={typeIdx === i}
                        onClick={() => {
                          setTypeIdx(i);
                          setError('');
                        }}
                        className={chipClass(typeIdx === i)}
                      >
                        {t(s.bn, s.en)}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 1 && (
                <div>
                  <label htmlFor="starter-requirements" className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আপনার প্রয়োজন সংক্ষেপে লিখুন', 'Briefly describe your requirements')}
                  </label>
                  <textarea
                    id="starter-requirements"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    rows={4}
                    placeholder={t(
                      'যেমন: আমার পোর্টফোলিওর জন্য ওয়েবসাইট, কাজের নমুনা আর CV থাকবে।',
                      'For example: a portfolio website with my work samples and CV.',
                    )}
                    className="mt-4 w-full rounded-2xl border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-3.5 leading-relaxed text-navy-900 placeholder:text-[#697C8A] focus:border-aqua-400 focus:outline-none dark:border-white/10 dark:bg-navy-950/60 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-[#697C8A] dark:text-slate-400">
                    {t('না লিখলেও চলবে, আলোচনায় ঠিক করা যাবে।', 'You can leave this blank and discuss it with us.')}
                  </p>
                </div>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আনুমানিক বাজেট কত? (ঐচ্ছিক)', 'Estimated budget (optional)')}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {BUDGETS.map((b, i) => (
                      <button
                        key={b.en}
                        type="button"
                        aria-pressed={budgetIdx === i}
                        onClick={() => setBudgetIdx(budgetIdx === i ? null : i)}
                        className={chipClass(budgetIdx === i)}
                      >
                        {t(b.bn, b.en)}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#697C8A] dark:text-slate-400">
                    {t('বাজেট না জানালেও চলবে, পরের ধাপে যান।', 'You may skip this and continue.')}
                  </p>
                </fieldset>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আপনার প্রজেক্টের সারসংক্ষেপ', 'Your project summary')}
                  </h3>
                  <dl className="mt-4 space-y-3 rounded-2xl bg-[#F4FAFB] p-5 dark:bg-navy-950/60">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-semibold text-[#697C8A] dark:text-slate-400">{t('ওয়েবসাইটের ধরন', 'Website type')}</dt>
                      <dd className="font-bold text-navy-900 dark:text-white">{typeLabel}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-semibold text-[#697C8A] dark:text-slate-400">{t('প্রয়োজন', 'Requirements')}</dt>
                      <dd className="max-w-sm text-right font-bold text-navy-900 dark:text-white">
                        {requirements.trim() || t('আলোচনা করে ঠিক করতে চাই', 'To be discussed')}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-semibold text-[#697C8A] dark:text-slate-400">{t('আনুমানিক বাজেট', 'Estimated budget')}</dt>
                      <dd className="font-bold text-navy-900 dark:text-white">{budgetLabel}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm text-[#697C8A] dark:text-slate-400">
                    {t('কিছু বদলাতে চাইলে উপরের ধাপে ক্লিক করে সম্পাদনা করুন।', 'To change anything, click a step above and edit.')}
                  </p>
                </div>
              )}
            </div>

            {error && (
              <p role="alert" className="mt-3 font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5EFF1] pt-6 dark:border-white/10">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="btn-outline rounded-2xl px-6 py-3.5 font-bold"
                >
                  {t('পেছনে', 'Back')}
                </button>
              )}
              {step < 3 ? (
                <button type="button" onClick={next} className="btn-aqua inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-bold">
                  {step === 2 && budgetIdx === null ? t('এড়িয়ে যান', 'Skip') : t('পরের ধাপ', 'Continue')}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <a
                  href={waLink(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aqua inline-flex items-center gap-2.5 rounded-2xl px-7 py-3.5 font-bold"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                  {t('প্রজেক্ট শুরু করুন', 'Start Your Project')}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */


export default function Home() {
  const { t, num } = useLanguage();
  const location = useLocation();
  const previewName = t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');
  // Video is in the first paint; it is hidden only for reduced motion or a slow
  // connection (3G included). Otherwise the bright poster stays. A video error
  // falls back to the poster too.
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
    const slow = conn ? ['slow-2g', '2g', '3g'].includes(conn.effectiveType ?? '') : false;
    if (reduced || slow) setShowVideo(false);
  }, []);
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(el, { offset: -84, immediate: reduced });
      } else {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const heroRef = useRef<HTMLElement | null>(null);
  const heroRaf = useRef(0);

  // Hero parallax: pointer position becomes --mx and --my in the
  // range -1 to 1, written at most once per frame. Fine pointers
  // only, so touch scrolling never fights it, and reduced motion
  // keeps the hero still.
  const onHeroPointer = (e: ReactPointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    cancelAnimationFrame(heroRaf.current);
    heroRaf.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
    });
  };

  const onHeroLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    cancelAnimationFrame(heroRaf.current);
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(el, { offset: -84, immediate: reduced });
    } else {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* ================= HERO ================= */}
      {/* Video hero: white wavy video bg + poster fallback + bottom scrim. Motto is the biggest message, navy text with a soft white glow, no box behind the text. */}
      <section
        ref={heroRef}
        onPointerMove={onHeroPointer}
        onPointerLeave={onHeroLeave}
        className="hero-stage relative flex min-h-screen flex-col justify-center overflow-hidden pb-24 pt-24 md:pt-28"
        style={{ minHeight: '100svh' }}
      >
        <img
          src="/hero-video-poster.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-media-layer absolute inset-0 h-full w-full object-cover"
        />
        {showVideo && (
          <video
            className="hero-media-layer absolute inset-0 h-full w-full object-cover"
            poster="/hero-video-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            ref={(el) => {
              videoRef.current = el;
              if (el) el.muted = true;
            }}
            onError={(e) => {
              // A <source> error (e.g. the mobile source skipped by its media
              // query) is not a video failure. Hide only when the <video>
              // itself errors, i.e. every source failed.
              if (e.target === e.currentTarget) setShowVideo(false);
            }}
          >
            <source src="/hero-video-mobile.mp4" media="(max-width: 768px)" type="video/mp4" />
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}
        <div
          className="hero-light-layer absolute inset-0"
          aria-hidden="true"
        />
        {showVideo && (
          <button
            type="button"
            onClick={() => {
              const v = videoRef.current;
              if (!v) return;
              if (v.paused) {
                v.play();
                setVideoPaused(false);
              } else {
                v.pause();
                setVideoPaused(true);
              }
            }}
            aria-label={videoPaused ? t('ভিডিও চালান', 'Play video') : t('ভিডিও থামান', 'Pause video')}
            className="absolute bottom-5 left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-navy-900 shadow-lg transition hover:bg-white active:scale-95"
          >
            {videoPaused ? <Play size={20} /> : <Pause size={20} />}
          </button>
        )}
        <div className="relative mx-auto max-w-6xl px-3 text-center lg:px-8">
          <h1 className="hero-depth-1 font-hero text-[clamp(1.75rem,9vw,6.5rem)] font-extrabold leading-[1.2] [filter:drop-shadow(0_2px_18px_rgba(255,255,255,0.75))]">
            <span className="block text-navy-900">{t('তুমি সফল হলে,', 'If you succeed,')}</span>
            <span className="block text-aqua-600">{t('সফল হবে বাংলাদেশ', 'Bangladesh will succeed')}</span>
          </h1>
          <Reveal delay={200}>
            <p className="hero-depth-2 mx-auto mt-6 max-w-3xl text-xl font-bold text-navy-900 [filter:drop-shadow(0_2px_12px_rgba(255,255,255,0.8))] md:text-2xl">
              {t('আপনার কাজের জন্য, আপনার নিজস্ব ওয়েবসাইট।', 'Your Work Deserves a Website.')}
            </p>
            <p className="hero-depth-3 mx-auto mt-3 max-w-3xl leading-relaxed text-navy-900/80 [filter:drop-shadow(0_2px_12px_rgba(255,255,255,0.8))] md:text-lg">
              {t('শিক্ষার্থী, পেশাজীবী, ফ্রিল্যান্সার ও উদ্যোক্তাদের জন্য Personal Portfolio এবং Professional Website তৈরি করি। পাশাপাশি Business, Brand ও Organization Website নিয়েও কাজ করি।', 'We build Personal Portfolio and Professional Websites for students, professionals, freelancers and entrepreneurs, alongside Business, Brand and Organization websites.')}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="hero-depth-2 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Magnetic>
                <Link
                  to="/work"
                  className="btn-aqua flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-center text-lg font-bold"
                >
                  {t('আমাদের কাজ দেখুন', 'See Our Work')}
                  <ArrowRight size={22} />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={waLink(t('আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my brand.'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-2xl border-2 border-navy-900/30 bg-white/60 px-8 py-4 text-lg font-bold text-navy-900 transition hover:bg-white active:scale-[0.97]"
                >
                  <MessageCircle size={22} className="text-[#25D366]" />
                  {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                </a>
              </Magnetic>
            </div>
          </Reveal>
          <Reveal delay={520}>
            <div className="hero-depth-3 mt-8 flex justify-center">
              <StudioStatus />
            </div>
          </Reveal>
        </div>
        <button
          type="button"
          onClick={scrollToExplore}
          aria-label={t('নিচে দেখুন', 'Scroll down to explore')}
          className="absolute bottom-5 left-1/2 z-10 flex h-12 w-8 -translate-x-1/2 items-start justify-center rounded-full border-2 border-navy-900/30 bg-white/40 pt-2 transition hover:border-aqua-500 hover:bg-white/70 active:scale-95"
        >
          <span aria-hidden="true" className="scroll-cue-dot h-2 w-2 rounded-full bg-aqua-600" />
        </button>
      </section>

      {/* ================= MOTTO STRIP ================= */}
      <section id="explore" className="bg-aqua-400 px-5 py-6 text-center md:py-8">
        <Reveal direction="none">
          <p className="font-display text-2xl font-bold leading-snug text-navy-950 md:text-[2rem]">
            {t('তুমি সফল হলে, সফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
          </p>
        </Reveal>
      </section>

      {/* ================= REAL SITES STRIP (B96) ================= */}
      <RealSitesStrip />

      {/* ================= THE PROBLEM: DATA FIELD ================= */}
      <section className="relative overflow-hidden bg-white py-20 transition-colors dark:bg-navy-950 md:py-28">
        <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-bold tracking-[0.22em] text-aqua-600 dark:text-aqua-300">
                {t('টাঙ্গাইল, হাতে যাচাই করা গবেষণা', 'TANGAIL, HAND-VERIFIED RESEARCH')}
              </p>
              <div className="font-display mt-4 text-[clamp(6rem,18vw,11rem)] font-bold leading-none tabular-nums text-navy-900 dark:text-white">
                {t('৮৩%', '83%')}
              </div>
              <h2 className="mt-4 max-w-md text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-4xl md:leading-snug">
                {t('ভালো কাজ, কিন্তু অনলাইনে অদৃশ্য।', 'Good work, invisible online.')}
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#697C8A] dark:text-slate-300">
                {t(
                  'আমরা যাচাই করা প্রতি ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই। কাস্টমার আগে অনলাইনে দেখে, তারপর কিনতে যায়।',
                  'Of every 300 businesses we checked, 249 have no website at all. Customers look online first, then buy.',
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <p className="font-display text-4xl font-bold tabular-nums text-aqua-600 dark:text-aqua-300">
                    <CountUp end={249} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-900/70 dark:text-slate-400">
                    {t('ওয়েবসাইট নেই', 'No website')}
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold tabular-nums text-navy-900/60 dark:text-white/60">
                    <CountUp end={51} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-900/70 dark:text-slate-400">
                    {t('ওয়েবসাইট আছে', 'Has a website')}
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold tabular-nums text-navy-900 dark:text-white">
                    <CountUp end={1316} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-900/70 dark:text-slate-400">
                    {t('ব্যবসা একে একে যাচাই করা', 'Businesses verified one by one')}
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-7">
              <figure className="rounded-[28px] border border-[#E5EFF1] bg-[#F4FAFB] p-6 shadow-card dark:border-white/10 dark:bg-navy-900 md:p-9">
                <DataField />
                <figcaption className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-navy-900/75 dark:text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded-[3px] bg-aqua-500" aria-hidden="true" />
                    {t('২৪৯টি, ওয়েবসাইট নেই', '249, no website')}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded-[3px] bg-slate-200 dark:bg-white/20" aria-hidden="true" />
                    {t('৫১টি, ওয়েবসাইট আছে', '51, has a website')}
                  </span>
                  <span className="ml-auto text-[#697C8A] dark:text-slate-400">
                    {t('প্রতিটি ঘর = একটি ব্যবসা, নমুনা ৩০০টি', 'Each unit = one business, sample of 300')}
                  </span>
                </figcaption>
              </figure>
              <p className="mt-4 text-sm leading-relaxed text-[#697C8A] dark:text-slate-400">
                {t(
                  'নমুনা ৩০০টি ব্যবসা টাঙ্গাইলে হাতে যাচাই করা। এর বাইরে আমাদের যাচাই করা ব্যবসার তালিকায় আছে ১,৩১৬টি ব্যবসা, যাদের সাথে আমরা একে একে যোগাযোগ করি।',
                  'The 300-business sample was hand-verified in Tangail. Beyond it, our verified database holds 1,316 businesses we contact one by one.',
                )}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= JOURNEY: INVISIBLE TO VISIBLE ================= */}
      <section className="overflow-hidden bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              title={t('অদৃশ্য থেকে দৃশ্যমান, মাত্র ৩টি ধাপে', 'Invisible to visible, in just 3 steps')}
              subtitle={t('কথা থেকে লাইভ ওয়েবসাইট। কোনো টেকনিক্যাল ঝামেলা নেই, আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।', 'From a conversation to a live website. No technical hassle, we do all the work, you just look and tell us.')}
            />
            <p className="font-display hidden text-7xl font-bold leading-none text-aqua-400/25 lg:block" aria-hidden="true">
              {t('০১→০৩', '01→03')}
            </p>
          </div>

          <div className="relative mt-16">
            <span className="journey-line absolute left-0 right-0 top-7 hidden h-0.5 md:block" aria-hidden="true" />
            <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <Reveal key={s.bn.title} delay={i * 160} className={i === 1 ? 'md:translate-y-10' : ''}>
                  <div className="group">
                    <div className="flex items-center gap-4">
                      <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-lift transition-transform duration-300 group-hover:-translate-y-1 dark:bg-aqua-400 dark:text-navy-950">
                        <s.icon size={26} aria-hidden="true" />
                      </span>
                      <span className="font-display text-6xl font-bold leading-none tabular-nums text-aqua-500/90 dark:text-aqua-300">
                        {t(['০১','০২','০৩'][i], ['01','02','03'][i])}
                      </span>
                    </div>
                    <p className="mt-6 text-xs font-bold tracking-[0.22em] text-aqua-600 dark:text-aqua-300">
                      {t(
                        ['কথোপকথন', 'ডেমো দেখে সিদ্ধান্ত', 'লাইভ ওয়েবসাইট'][i],
                        ['CONVERSATION', 'SEE THE DEMO, DECIDE', 'LIVE WEBSITE'][i],
                      )}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-navy-900 dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                    <p className="mt-3 max-w-sm leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn.desc, s.en.desc)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-16 flex items-center justify-between text-sm font-bold tracking-wide md:mt-24">
              <span className="inline-flex items-center gap-2 text-navy-900/50 dark:text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" aria-hidden="true" />
                {t('অদৃশ্য', 'INVISIBLE')}
              </span>
              <span className="mx-4 h-px flex-1 bg-gradient-to-r from-slate-200 via-aqua-300 to-aqua-500 dark:from-white/10" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-aqua-600 dark:text-aqua-300">
                {t('দৃশ্যমান', 'VISIBLE')}
                <span className="status-dot-open h-2.5 w-2.5 rounded-full bg-aqua-500" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DEMO SAMPLES ================= */}
      <DemoSamples siteName={previewName} />

      {/* ===== KEPT FROM SHAFOL 2.0 (user screenshots, do not remove) ===== */}
      <WebsiteExplorer />
      <Approach />
      <WhyShafol />
      <PricingPreview />
      <FaqSection />
      <ProjectStarter />

      <BigCTA showFacebook />
    </>
  );
}
