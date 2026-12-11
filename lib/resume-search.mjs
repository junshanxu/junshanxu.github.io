import { coreLanguages, education, news, profile, projects } from '../data/resume-content.mjs';

const plainText = (text) => text.replace(/\*\*|`/g, '');

/** Current, public resume content only. No historical search-only claims. */
export const resumeRecords = [
  ...Object.entries(projects).map(([id, project]) => ({
    id: `proj-${id}`,
    category: 'Selected Project',
    link: id === 'cindy' ? '#project-cindy' : `#project-${id}`,
    en: { title: project.titleEn, period: '', tech: project.tech, content: plainText([project.summaryEn, ...project.pointsEn].filter(Boolean).join('\n')) },
    zh: { title: project.titleZh, period: '', tech: project.tech, content: plainText([project.summaryZh, ...project.pointsZh].filter(Boolean).join('\n')) },
  })),
  {
    id: 'edu-hdu', category: 'Education', link: '#education',
    en: { title: `${education.hdu.schoolEn} (HDU)`, period: education.hdu.periodEn, tech: "Master's", content: `${education.hdu.detailsEn}. Core coursework: ${education.hdu.coursesEn}. ${education.hdu.practicumEn}` },
    zh: { title: `${education.hdu.schoolZh}（杭电 HDU）`, period: education.hdu.periodZh, tech: '硕士', content: `${education.hdu.detailsZh}。核心课程：${education.hdu.coursesZh}。${education.hdu.practicumZh}` },
  },
  {
    id: 'edu-ncwu', category: 'Education', link: '#education',
    en: { title: `${education.ncwu.schoolEn} (NCWU)`, period: education.ncwu.period, tech: education.ncwu.degreeEn, content: `${education.ncwu.rankEn}. ${education.ncwu.awardEn}. Core coursework: ${education.ncwu.coursesEn}` },
    zh: { title: `${education.ncwu.schoolZh}（华水 NCWU）`, period: education.ncwu.period, tech: education.ncwu.degreeZh, content: `${education.ncwu.rankZh}；${education.ncwu.awardZh}。核心课程：${education.ncwu.coursesZh}` },
  },
  ...news.map((item, index) => ({
    id: `news-${index}`, category: 'News', link: '#news',
    en: { title: item.en, period: item.date, tech: '', content: item.en },
    zh: { title: item.zh, period: item.date, tech: '', content: item.zh },
  })),
  {
    id: 'languages', category: 'Language', link: '#about',
    en: { title: 'Working languages', period: '', tech: '', content: profile.languagesEn },
    zh: { title: '工作语言', period: '', tech: '', content: profile.languagesZh },
  },
  {
    id: 'skills', category: 'Capability', link: '#skills',
    en: { title: 'Core Languages', period: '', tech: coreLanguages.join(' · '), content: coreLanguages.join(', ') },
    zh: { title: '主要语言', period: '', tech: coreLanguages.join(' · '), content: coreLanguages.join('、') },
  },
];

/** The same passage definition is used when building and validating vectors. */
export function passageText(fields) {
  return [fields.title, fields.tech ? `(${fields.tech})` : '', fields.content].filter(Boolean).join('\n');
}

// A vector is usable only for the exact current passage and expected dimension.
// Updating visible copy immediately invalidates its older cached vector.
export function semanticPool(index, lang) {
  return resumeRecords.flatMap((record) => {
    const indexed = index.records.find((item) => item.id === record.id);
    const fields = indexed?.[lang];
    const vector = fields?.embedding;
    if (!Array.isArray(vector) || vector.length !== index.dimensions || !vector.length ||
        !vector.every(Number.isFinite) || passageText(fields) !== passageText(record[lang])) return [];
    return [{ record, vector }];
  });
}

/** Deterministic fallback shared by the API and static-export browser search. */
export function searchResume(query, lang = 'en', limit = 5) {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  return resumeRecords.map((record) => {
    const fields = record[lang];
    const title = fields.title.toLowerCase();
    const tech = fields.tech.toLowerCase();
    const content = fields.content.toLowerCase();
    let hits = 0;
    let score = 0;
    for (const token of tokens) {
      const match = title.includes(token) ? 3 : tech.includes(token) ? 2 : content.includes(token) ? 1 : 0;
      if (match) hits++;
      score += match;
    }
    return { id: record.id, category: record.category, link: record.link, ...fields, score: score / (tokens.length * 3), hits };
  }).filter((result) => result.hits === tokens.length)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ id, category, link, title, period, tech, content, score }) => ({ id, category, link, title, period, tech, content, score }));
}

/** Exact project/school names should lead, even if a news item scores similarly. */
export function rankSearchResults(query, lang, semanticResults, limit = 5) {
  const lexical = searchResume(query, lang, limit);
  const normalizedQuery = query.trim().toLowerCase();
  const namedMatches = new Set(resumeRecords.filter((record) =>
    record.category !== 'News' && record[lang].title.toLowerCase()
      .split(/\s*\/\s*|[（）()]/).some((name) => name.trim() === normalizedQuery),
  ).map((record) => record.id));
  const combined = new Map(semanticResults.map((result) => [result.id, { ...result, score: Math.max(0, result.score) * 0.25 }]));
  for (const result of lexical) {
    combined.set(result.id, { ...result, score: result.score * 0.75 + (combined.get(result.id)?.score ?? 0) });
  }
  return [...combined.values()].sort((a, b) =>
    Number(namedMatches.has(b.id)) - Number(namedMatches.has(a.id)) || b.score - a.score,
  ).slice(0, limit);
}
