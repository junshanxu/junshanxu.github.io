'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import AcademicRankValue from './AcademicRankValue';
import FeishuContact from './FeishuContact';
import LanguageToggle from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import OpenSourceProjects from './OpenSourceProjects';
import ScrollProgress from './ScrollProgress';
import WeChatContact from './WeChatContact';
import { useResumeLanguage } from './language';
import { PERSON_SCHEMA, SITE_LAST_UPDATED } from './site';
import VisitorBadge from './VisitorBadge';
import { coreLanguages, education, news } from '@/data/resume-content.mjs';

type IconProps = { className?: string };

type TechItem = {
  name: string;
  icon: string;
  invertDark?: boolean;
};

type TechGroup = {
  title: string;
  items: TechItem[];
  featured?: boolean;
};

const TECH_GROUPS: TechGroup[] = [
  {
    title: 'Core Languages',
    featured: true,
    items: coreLanguages.map((name) => ({
      name,
      icon: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name.toLowerCase()}/${name.toLowerCase()}-${name === 'Go' ? 'original-wordmark' : 'original'}.svg`,
    })),
  },
];

const TechBadge = ({ name, icon, invertDark }: TechItem) => (
  <li className="group/list-item">
    <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 transition-colors duration-200 hover:border-blue-200 hover:bg-slate-50 dark:border-neutral-700 dark:bg-[#1b1b1a] dark:hover:border-blue-800 dark:hover:bg-[#242423]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={name}
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className={`h-5 w-5 ${invertDark ? 'dark:invert' : ''}`}
      />
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
    </span>
  </li>
);

const MailIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2.5" />
    <path d="M4 7.5L12 13.25L20 7.5" />
  </svg>
);

const GithubIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.6 2 12.26c0 4.53 2.87 8.37 6.84 9.72.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.12-1.52-1.12-1.52-.91-.64.07-.63.07-.63 1.01.08 1.55 1.07 1.55 1.07.9 1.6 2.36 1.13 2.93.86.09-.67.35-1.13.64-1.39-2.22-.26-4.56-1.15-4.56-5.13 0-1.13.39-2.06 1.03-2.78-.11-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.06A9.2 9.2 0 0 1 12 7.25c.83 0 1.67.12 2.45.36 1.9-1.34 2.74-1.06 2.74-1.06.56 1.42.22 2.47.11 2.73.64.72 1.03 1.65 1.03 2.78 0 3.99-2.34 4.86-4.57 5.12.36.32.69.95.69 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.6.69.49A10.28 10.28 0 0 0 22 12.26C22 6.6 17.52 2 12 2Z" />
  </svg>
);

const ModelScopeIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  // ModelScope's favicon is served by its official domain/CDN.
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://modelscope.cn/favicon.ico" alt="" className={`${className} object-contain`} aria-hidden="true" />
);

const KaggleIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 3v18M17 8l-10 8m4-3 7 8" />
  </svg>
);

const XIcon = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
  </svg>
);

const EducationSection = ({ zh }: { zh: boolean }) => (
  <section id="education" className="academic-section animate-fade-in-up delay-400">
    <h2 className="academic-section-title">{zh ? '教育经历' : 'Education'}</h2>
    <div className="academic-education-entry">
      <div className="academic-education-school academic-education-layout">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
          {zh ? education.hdu.schoolZh : education.hdu.schoolEn}
          {zh && <span className="mt-0.5 block text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
            {education.hdu.schoolEn}
          </span>}
        </h3>
        <p className="academic-education-date">
          {zh ? education.hdu.periodZh : education.hdu.periodEn}
        </p>
        <p className="academic-education-coursework">
          <span className="font-medium">{zh ? '核心课程：' : 'Core coursework:'}</span>{' '}
          <a href="https://faculty.hdu.edu.cn/jsjxy/zwh/main.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline decoration-blue-400/50 underline-offset-2 hover:decoration-blue-600 dark:text-blue-300">
            {zh ? '人工智能与模式识别' : 'Artificial Intelligence and Pattern Recognition'}
          </a>
          {zh ? '、' : ', '}
          {zh ? '人工智能工程实训（' : 'AI Engineering Practicum ('}
          <a href="https://mil.hdu.edu.cn/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline decoration-blue-400/50 underline-offset-2 hover:decoration-blue-600 dark:text-blue-300" title={zh ? '杭州电子科技大学媒体智能实验室（MIL Lab）' : 'HDU Media Intelligence Laboratory (MIL Lab)'}>
            MIL Lab
          </a>
          {zh ? '）' : ')'}
        </p>
        <p className="academic-education-coursework mt-2">{zh ? education.hdu.practicumZh : education.hdu.practicumEn}</p>
      </div>
    </div>
    <div className="academic-education-entry">
      <div className="academic-education-school academic-education-layout">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
              {zh ? education.ncwu.schoolZh : education.ncwu.schoolEn}
              {zh && <span className="mt-0.5 block text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">{education.ncwu.schoolEn} (NCWU)</span>}
            </h3>
          </div>
        </div>
        <p className="academic-education-date">{education.ncwu.period}</p>
        <div className="academic-education-details flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{zh ? education.ncwu.degreeZh : education.ncwu.degreeEn}</span>
          <AcademicRankValue value={education.ncwu.rankValue} label={zh ? education.ncwu.rankZh : education.ncwu.rankEn} />
          <span className="text-sm text-slate-600 dark:text-slate-400">
          {zh ? education.ncwu.awardZh : education.ncwu.awardEn}
          </span>
        </div>
        <p className="academic-education-coursework">
          <span className="font-medium">{zh ? '核心课程：' : 'Core coursework:'}</span> {zh ? education.ncwu.coursesZh : education.ncwu.coursesEn}
        </p>
      </div>
    </div>
  </section>
);

const NewsSection = ({ zh }: { zh: boolean }) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const openIfRequested = () => {
      if (window.location.hash === '#news') setExpanded(true);
    };
    const openFromLink = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('a[href="#news"]')) setExpanded(true);
    };
    openIfRequested();
    window.addEventListener('hashchange', openIfRequested);
    document.addEventListener('click', openFromLink);
    return () => {
      window.removeEventListener('hashchange', openIfRequested);
      document.removeEventListener('click', openFromLink);
    };
  }, []);

  return (
    <section id="news" className={`academic-section${expanded ? '' : ' is-collapsed'}`}>
      <h2 className="academic-section-title">
        <button
          type="button"
          className="academic-section-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          <span>{zh ? '近期动态' : 'News'}</span>
          <span aria-hidden="true">{expanded ? '⌃' : '⌄'}</span>
        </button>
      </h2>
      {expanded ? (
        <ul className="academic-news-list">
          {news.map((item) => <li key={`${item.date}-${item.en}`}><time>{item.date}</time><span>{'href' in item && item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline decoration-blue-400/50 underline-offset-2 hover:decoration-blue-600 dark:text-blue-300">{zh ? item.zh : item.en}</a> : (zh ? item.zh : item.en)}</span></li>)}
        </ul>
      ) : null}
    </section>
  );
};

export default function Resume() {
  const language = useResumeLanguage();
  const zh = language === 'zh';
  const [footerExpanded, setFooterExpanded] = useState(false);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
      />
      <ScrollProgress />
      <div className="academic-page min-h-screen bg-[#f5f6f8] px-3 py-5 font-sans text-gray-800 transition-colors duration-300 dark:bg-[#17191d] dark:text-gray-100 sm:px-6 sm:py-8 lg:px-8">
        <div
          lang={language === 'en' ? 'en' : 'zh-CN'}
          className="resume-card relative mx-auto bg-white transition-colors duration-300 dark:bg-[#17191d]"
        >
          {/* === 头部信息 === */}
          <header id="about" className="academic-profile-header text-slate-900 dark:text-white">
            <div className="academic-profile-identity">
                <div
                  className="academic-portrait relative aspect-[1290/1733] flex-shrink-0 select-none overflow-hidden rounded-sm ring-1 ring-slate-200 dark:ring-white/10"
                  onContextMenu={(event) => event.preventDefault()}
                >
                  <Image
                    src="/profile.jpg"
                    alt="Xu Junshan"
                    fill
                    sizes="(min-width: 960px) 112px, 80px"
                    className="object-cover object-top"
                    priority
                    draggable={false}
                  />
                </div>
                <div className="academic-profile-copy">
                  <h1
                    title="许君山"
                    className="cursor-help text-slate-950 dark:text-white"
                  >
                    {zh ? '许君山' : 'Xu Junshan'}
                  </h1>
                  <p className="academic-profile-name">{zh ? 'Xu Junshan' : '许君山'}</p>
                </div>
            </div>
            <div className="academic-profile-controls">
              <LanguageToggle />
              <ThemeToggle />
            </div>
                    <nav className="academic-contact-links" aria-label={zh ? '联系方式' : 'Contact links'}>
                      <a
                        href="mailto:yuaiccc@aliyun.com"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                        aria-label={zh ? '发送邮件至 yuaiccc@aliyun.com' : 'Email yuaiccc@aliyun.com'}
                        title={zh ? '发送邮件至 yuaiccc@aliyun.com' : 'Email yuaiccc@aliyun.com'}
                      >
                        <MailIcon className="h-5 w-5" />
                      </a>
                      <a
                        href="https://github.com/junshanxu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                        aria-label={zh ? '打开我的 GitHub 主页' : 'Open my GitHub profile'}
                        title={zh ? '打开我的 GitHub 主页' : 'Open my GitHub profile'}
                      >
                        <GithubIcon className="h-5 w-5" />
                      </a>
                      <a
                        href="https://www.kaggle.com/yuaiccc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="academic-kaggle-link"
                        aria-label={zh ? '打开我的 Kaggle 主页' : 'Open my Kaggle profile'}
                        title="Kaggle · yuaiccc"
                      >
                        <KaggleIcon className="h-5 w-5 text-[#20beff]" />
                      </a>
                      <a
                        href="https://orcid.org/0009-0008-1042-8314"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#a6ce39] transition hover:bg-slate-100 dark:hover:bg-neutral-900"
                        aria-label="ORCID: 0009-0008-1042-8314"
                        title="ORCID: 0009-0008-1042-8314"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#a6ce39]" aria-hidden="true">
                          <circle cx="12" cy="12" r="12" fill="currentColor" />
                          <text x="5.2" y="16.6" fill="white" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">iD</text>
                        </svg>
                      </a>
                      <a
                        href="https://x.com/Hakikeioak"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                        aria-label={zh ? '打开我的 X 主页' : 'Open my X profile'}
                        title={zh ? '打开我的 X 主页' : 'Open my X profile'}
                      >
                        <XIcon className="h-5 w-5" />
                      </a>
                      <a
                        href="https://modelscope.cn/profile/yuaiccc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                        aria-label={zh ? '打开我的 ModelScope 主页' : 'Open my ModelScope profile'}
                        title={zh ? '打开我的 ModelScope 主页' : 'Open my ModelScope profile'}
                      >
                        <ModelScopeIcon className="h-5 w-5 text-[#1677ff]" />
                      </a>
                      <div className="academic-contact-tools">
                        <WeChatContact />
                        <FeishuContact />
                      </div>
                    </nav>
            <nav className="academic-nav" aria-label={zh ? '页面导航' : 'Page navigation'}>
              {[
                ['education', zh ? '教育' : 'Education'],
                ['news', zh ? '动态' : 'News'],
                ['projects', zh ? '项目' : 'Projects'],
                ['skills', zh ? '技能' : 'Skills'],
              ].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
          </header>

          <main className="academic-content">
            <EducationSection zh={zh} />

            <NewsSection zh={zh} />

            <section id="projects" className="academic-section academic-projects">
              <h2 className="academic-section-title">{zh ? '项目与开源' : 'Selected Projects'}</h2>
              <OpenSourceProjects />
            </section>
            <section id="skills" className="academic-section animate-fade-in-up delay-300">
              <h2 className="academic-section-title">{zh ? '技能' : 'Skills'}</h2>
              <div className="academic-skills space-y-4 rounded-lg border border-gray-200 bg-slate-50 p-5 dark:border-neutral-800 dark:bg-[#17191d]">
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className={`space-y-3 rounded-lg p-3 ${group.featured ? 'border border-blue-200 bg-blue-50/70 dark:border-blue-900/70 dark:bg-[#141413]' : ''}`}
                  >
                    <h3 className={`text-xs uppercase tracking-[0.14em] font-mono ${group.featured ? 'font-bold text-blue-600 dark:text-blue-300' : 'font-semibold text-gray-500 dark:text-gray-400'}`}>
                      {zh ? ({ 'Core Languages': '主要语言', 'AI & CS': 'AI 与计算机科学', Engineering: '工程开发', 'Backend & Data': '后端与数据', 'DevOps & Tools': 'DevOps 与工具' }[group.title] ?? group.title) : group.title}
                    </h3>
                    <ul className="flex flex-wrap gap-3" aria-label={group.title}>
                      {group.items.map((item) => (
                        <TechBadge key={item.name} {...item} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <footer className="mt-8 border-t border-gray-200 pt-4 pb-2 text-sm text-gray-400 dark:border-neutral-800">
              <details hidden={!footerExpanded} className="text-center text-xs text-slate-500 dark:text-slate-400">
                <summary className="mx-auto w-fit cursor-pointer rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-neutral-900">
                  {zh ? '个人作品' : 'Personal projects'}
                </summary>
                <a
                  href="https://shuye520.space/"
                  className="inline-block px-3 py-2 underline underline-offset-4 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  {zh ? '旅行手帐' : 'Travel journal'}
                </a>
              </details>
              {!footerExpanded ? (
                <button
                  type="button"
                  onClick={() => setFooterExpanded(true)}
                  className="mt-3 flex h-7 w-full items-center justify-center gap-1 rounded-md px-2 text-xs text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-neutral-900 dark:hover:text-slate-300"
                  aria-expanded="false"
                >
                  <span aria-hidden="true">⌄</span>
                  <span>{zh ? '展开页脚信息' : 'Show footer details'}</span>
                </button>
              ) : (
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <span>© 2026 Xu Junshan (许君山)</span>
                <span aria-hidden="true">|</span>
                <span>{zh ? `最后更新：${SITE_LAST_UPDATED}` : `Last updated: ${SITE_LAST_UPDATED}.`}</span>
                <span aria-hidden="true">|</span>
                <VisitorBadge className="w-full sm:w-auto" initiallyExpanded />
                <span aria-hidden="true">|</span>
                <a
                  href="https://visitor-badge.laobi.icu/badge?page_id=xj3.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-slate-600 dark:hover:text-slate-300"
                  aria-label="Visit count"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://visitor-badge.laobi.icu/badge?page_id=xj3.tech" alt="Visit counter" className="h-5 w-auto" />
                </a>
                <button
                  type="button"
                  onClick={() => setFooterExpanded(false)}
                  className="text-xs text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-300"
                  aria-label={zh ? '收起页脚信息' : 'Hide footer details'}
                >
                  ⌃
                </button>
              </div>
              )}
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
