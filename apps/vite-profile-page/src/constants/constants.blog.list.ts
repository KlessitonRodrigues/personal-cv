import { TFunction } from 'i18next';

import type { IconsType } from 'src/components/common/common.icons.map';

export type BlogListItem = {
  name: string;
  category: string;
  url: string;
  file: string;
  icon: IconsType;
};

export const blogList = (t: TFunction): BlogListItem[] => [
  {
    name: t('blog_javascript'),
    category: t('blog_category_language'),
    url: 'blog/javascript',
    file: 'javascript.txt',
    icon: 'javascript',
  },
  {
    name: t('blog_typescript'),
    category: t('blog_category_language'),
    url: 'blog/typescript',
    file: 'typescript.txt',
    icon: 'typescript',
  },
  {
    name: t('blog_react'),
    category: t('blog_category_framework'),
    url: 'blog/react',
    file: 'react.txt',
    icon: 'react',
  },
  {
    name: t('blog_nextjs'),
    category: t('blog_category_framework'),
    url: 'blog/nextjs',
    file: 'nextjs.txt',
    icon: 'nextJS',
  },
  {
    name: t('blog_sql'),
    category: t('blog_category_database'),
    url: 'blog/sql',
    file: 'sql.txt',
    icon: 'database',
  },
  {
    name: t('blog_docker'),
    category: t('blog_category_cloud'),
    url: 'blog/docker',
    file: 'docker.txt',
    icon: 'docker',
  },
  {
    name: t('blog_aws'),
    category: t('blog_category_cloud'),
    url: 'blog/aws',
    file: 'aws.txt',
    icon: 'aws',
  },
  {
    name: t('blog_claude_code'),
    category: t('blog_category_ai'),
    url: 'blog/claude-notes',
    file: 'claude.notes.txt',
    icon: 'claude',
  },
  {
    name: t('blog_ai_agents'),
    category: t('blog_category_ai'),
    url: 'blog/ai-agents',
    file: 'ai-agents.txt',
    icon: 'openAI',
  },
  {
    name: t('blog_clojure'),
    category: t('blog_category_language'),
    url: 'blog/clojure',
    file: 'clojure.txt',
    icon: 'clojure',
  },
  {
    name: t('blog_csharp'),
    category: t('blog_category_language'),
    url: 'blog/csharp',
    file: 'csharp.txt',
    icon: 'csharp',
  },
  {
    name: t('blog_python'),
    category: t('blog_category_language'),
    url: 'blog/python',
    file: 'python.txt',
    icon: 'python',
  },
  {
    name: t('blog_dotnet'),
    category: t('blog_category_framework'),
    url: 'blog/dotnet',
    file: 'dotnet.txt',
    icon: 'dotnet',
  },
  {
    name: t('blog_english'),
    category: 'Language',
    url: 'blog/english',
    file: 'english.txt',
    icon: 'language',
  },
  {
    name: t('blog_git'),
    category: t('blog_category_cloud'),
    url: 'blog/git',
    file: 'git.txt',
    icon: 'git',
  },
  {
    name: t('blog_github'),
    category: t('blog_category_cloud'),
    url: 'blog/github',
    file: 'github.txt',
    icon: 'github',
  },
  {
    name: t('blog_design_patterns'),
    category: t('blog_category_methodology'),
    url: 'blog/gof',
    file: 'gof.txt',
    icon: 'graph',
  },
  {
    name: t('blog_mongodb'),
    category: t('blog_category_database'),
    url: 'blog/mongodb',
    file: 'mongodb.txt',
    icon: 'mongoDb',
  },
  {
    name: t('blog_linux'),
    category: t('blog_category_system'),
    url: 'blog/linux',
    file: 'linux.txt',
    icon: 'linux',
  },
  {
    name: t('blog_data_cience'),
    category: t('blog_category_language'),
    url: 'blog/data-science',
    file: 'data.science.txt',
    icon: 'notebook',
  },
  {
    name: t('blog_regex'),
    category: t('blog_category_general'),
    url: 'blog/regex',
    file: 'regex.txt',
    icon: 'textDocument',
  },
  {
    name: t('blog_html'),
    category: t('blog_category_language'),
    url: 'blog/html',
    file: 'html.txt',
    icon: 'html',
  },
  {
    name: t('blog_css'),
    category: t('blog_category_language'),
    url: 'blog/css',
    file: 'css.txt',
    icon: 'css',
  },
  {
    name: t('blog_colors'),
    category: t('blog_category_general'),
    url: 'blog/colors',
    file: 'colors.txt',
    icon: 'css',
  },
  {
    name: t('blog_markdown'),
    category: t('blog_category_language'),
    url: 'blog/markdown',
    file: 'markdown.txt',
    icon: 'textDocument',
  },
  {
    name: t('blog_nestjs'),
    category: t('blog_category_framework'),
    url: 'blog/nestjs',
    file: 'nestjs.txt',
    icon: 'nestJS',
  },
  {
    name: t('blog_nodejs'),
    category: t('blog_category_language'),
    url: 'blog/nodejs',
    file: 'nodejs.txt',
    icon: 'nodejs',
  },
  {
    name: t('blog_scrum'),
    category: t('blog_category_methodology'),
    url: 'blog/scrum',
    file: 'scrum.txt',
    icon: 'trello',
  },
];

export default blogList;
