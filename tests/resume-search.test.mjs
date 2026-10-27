import test from 'node:test';
import assert from 'node:assert/strict';
import { education, profile, projects } from '../data/resume-content.mjs';
import { resumeRecords, searchResume, semanticPool, rankSearchResults } from '../lib/resume-search.mjs';

test('metadata uses the concise site title while preserving the current identity in its description', () => {
  assert.equal(profile.siteTitle, 'Xu Junshan');
  assert.match(profile.descriptionZh, /杭州电子科技大学.*硕士研究生/);
  assert.doesNotMatch(profile.descriptionZh + profile.descriptionEn, /拟进入|拟入学|incoming|undergraduate/i);
  assert.match(profile.updatedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(profile.updatedAt >= '2026-10-20');
});

test('Chinese education search returns current program wording', () => {
  for (const query of ['杭州电子科技大学', '杭电', '卓越工程师学院', '硕士']) {
    const result = searchResume(query, 'zh')[0];
    assert.equal(result?.id, 'edu-hdu', query);
    assert.match(result.content, /硕士 · 卓越工程师学院/);
    assert.doesNotMatch(result.content, /AI星火班/);
    assert.doesNotMatch(JSON.stringify(result), /拟入学|预计/);
  }
});

test('English education search uses the same current program', () => {
  for (const query of ['Hangzhou Dianzi', 'School of Excellence Engineers']) {
    assert.equal(searchResume(query, 'en')[0]?.id, 'edu-hdu');
  }
  assert.equal(searchResume('AI Spark Class', 'en').length, 0);
});

test('master coursework and precise undergraduate dates stay synchronized with search', () => {
  assert.equal(education.hdu.coursesZh, '人工智能与模式识别、人工智能工程实训（大模型）、优化理论');
  assert.equal(education.ncwu.period, '2022.9—2026.6');
  assert.equal(education.ncwu.coursesZh, '深度学习、机器学习、线性代数、自然语言处理');
  assert.equal(education.ncwu.rankValue, 30);
  for (const query of ['人工智能与模式识别', '人工智能工程实训', '优化理论']) {
    const result = searchResume(query, 'zh')[0];
    assert.equal(result?.id, 'edu-hdu', query);
    assert.ok(result.content.includes(education.hdu.coursesZh));
  }
  assert.equal(searchResume('Optimization Theory', 'en')[0]?.id, 'edu-hdu');
  assert.equal(searchResume('线性代数', 'zh')[0]?.id, 'edu-ncwu');
  assert.equal(searchResume('Linear Algebra', 'en')[0]?.id, 'edu-ncwu');
  for (const language of ['zh', 'en']) {
    assert.equal(resumeRecords.find((record) => record.id === 'edu-ncwu')[language].period, education.ncwu.period);
  }
});

test('current projects and their contributions are searchable in both languages', () => {
  for (const lang of ['en', 'zh']) {
    assert.equal(searchResume('Cindy', lang)[0]?.id, 'proj-cindy');
    assert.equal(searchResume('Sparse', lang)[0]?.id, 'proj-sparse');
    assert.equal(searchResume('spaceVersion', lang)[0]?.id, 'proj-sparse');
  }
  assert.equal(searchResume('安全答题助手', 'zh')[0]?.id, 'proj-hdu');
  assert.match(searchResume('Cindy', 'zh')[0].content, /25\+ merged PR/);
  assert.ok(searchResume('Cindy', 'zh')[0].content.includes(projects.cindy.pointsZh.at(-1)));
  const sparse = searchResume('情侣共享空间', 'zh')[0];
  assert.equal(sparse?.id, 'proj-sparse');
  assert.match(sparse.content, /30 分钟有效的六位邀请码/);
  assert.doesNotMatch(sparse.content, /67 项业务操作|14 个集合/);
});

test('empty, unrelated, and retired-only terms do not return arbitrary old claims', () => {
  for (const query of ['', '  ', 'SillyTavern', 'nonexistent-xyz', 'Sparse unrelated-xyz']) {
    assert.deepEqual(searchResume(query, 'zh'), []);
  }
  assert.ok(searchResume('Cindy', 'en', 1).length <= 1);
});

test('stale, malformed, and wrong-dimension vectors are rejected', () => {
  const current = resumeRecords.find((record) => record.id === 'edu-hdu');
  const makeIndex = (embedding = [1, 0], content = current.zh.content) => ({
    dimensions: 2,
    records: [{ ...current, zh: { ...current.zh, content, embedding } }],
  });
  assert.equal(semanticPool(makeIndex(), 'zh').length, 1);
  assert.equal(semanticPool(makeIndex([1, 0], '拟入学硕士研究生'), 'zh').length, 0);
  assert.equal(semanticPool(makeIndex([1]), 'zh').length, 0);
  assert.equal(semanticPool(makeIndex([NaN, 0]), 'zh').length, 0);
  assert.equal(semanticPool({ dimensions: 2, records: [] }, 'zh').length, 0);
});

test('exact project names outrank a same-name news item in hybrid search', () => {
  const project = resumeRecords.find((record) => record.id === 'proj-cindy');
  const candidates = [project, { ...project, id: 'news-fixture', category: 'News', link: '#news' }];
  for (const lang of ['en', 'zh']) {
    const semantic = candidates.map((record) => ({ id: record.id, category: record.category, link: record.link, ...record[lang], score: record.category === 'News' ? 1 : 0 }));
    assert.equal(rankSearchResults('Cindy', lang, semantic)[0].id, 'proj-cindy');
  }
});
