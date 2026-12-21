import { profile } from '@/data/resume-content.mjs';

export const SITE_URL = 'https://xj3.tech';
export const SITE_NAME = profile.siteTitle;
export const BILIBILI_URL = 'https://space.bilibili.com/10416555';
export const SITE_LAST_UPDATED = profile.updatedAt;
export const SITE_DESCRIPTION = profile.descriptionZh;

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Xu Junshan',
  alternateName: ['许君山', 'Junshan Xu'],
  givenName: 'Junshan',
  familyName: 'Xu',
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  jobTitle: 'AI Application Developer / Backend Engineer',
  description: profile.descriptionEn,
  disambiguatingDescription:
    "Software engineer and master's student at Hangzhou Dianzi University, based in China. Not affiliated with any homonymous academic researcher.",
  nationality: 'Chinese',
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'North China University of Water Resources and Electric Power',
      sameAs:
        'https://en.wikipedia.org/wiki/North_China_University_of_Water_Resources_and_Electric_Power',
    },
  ],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Hangzhou Dianzi University',
    sameAs: 'https://en.wikipedia.org/wiki/Hangzhou_Dianzi_University',
  },
  email: 'mailto:yuaiccc@aliyun.com',
  knowsAbout: [
    'LLM Agent',
    'AI Agent',
    'Multimodal LLM',
    'Computer Vision',
    'Feishuye Agent',
    '飞书叶',
    'LangGraph',
    'RAG',
    'Retrieval-Augmented Generation',
    'Hybrid Retrieval',
    'BM25',
    'Vector Search',
    'LangChain',
    'Feishu Open Platform',
    'OceanBase',
    'Large Language Models',
    'Local Embeddings',
    'GraphRAG',
    'Multimodal Memory',
    'Hugging Face',
    'Dify',
    'OCR',
    'Python',
    'Go',
    'Java',
    'Spring Boot',
    'MyBatis',
    'Redis',
    'MySQL',
    'RabbitMQ',
    'Node.js',
    'TypeScript',
    'Next.js',
    'React',
    'Vue',
    'OpenClaw',
    'DeerFlow',
    'Claude Code',
    'OpenAI Codex',
    'Coding Agents',
    'Hermes',
  ],
  sameAs: [
    SITE_URL,
    'https://github.com/junshanxu',
    'https://modelscope.cn/profile/yuaiccc',
    BILIBILI_URL,
    'https://x.com/Hakikeioak',
  ],
};

export const PROFILE_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@id': `${SITE_URL}/#person`,
    '@type': 'Person',
    name: 'Xu Junshan',
    alternateName: '许君山',
    url: SITE_URL,
  },
  url: SITE_URL,
  inLanguage: ['zh-CN', 'en'],
  dateModified: SITE_LAST_UPDATED,
};
