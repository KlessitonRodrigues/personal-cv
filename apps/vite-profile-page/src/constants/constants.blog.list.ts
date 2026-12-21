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
    name: t('blog_aws'),
    category: t('blog_category_cloud'),
    url: 'blog/aws',
    file: 'aws.txt',
    icon: 'aws',
  },
  {
    name: t('blog_react'),
    category: t('blog_category_framework'),
    url: 'blog/react',
    file: 'react.txt',
    icon: 'react',
  },
  {
    name: 'Claude Code',
    category: 'AI',
    url: 'blog/claude-notes',
    file: 'claude.notes.txt',
    icon: 'claude',
  },
  {
    name: 'Clojure',
    category: 'Language',
    url: 'blog/clojure',
    file: 'clojure.txt',
    icon: 'clojure',
  },
  {
    name: 'C#',
    category: 'Language',
    url: 'blog/csharp',
    file: 'csharp.txt',
    icon: 'csharp',
  },
  {
    name: 'Data Science',
    category: 'Data',
    url: 'blog/data-science',
    file: 'data.science.txt',
    icon: 'notebook',
  },
  {
    name: '.NET Ecosystem',
    category: 'Framework',
    url: 'blog/dotnet',
    file: 'dotnet.txt',
    icon: 'dotnet',
  },
  {
    name: 'English Notes',
    category: 'Language',
    url: 'blog/english',
    file: 'english.txt',
    icon: 'language',
  },
  {
    name: 'Git',
    category: 'Version Control',
    url: 'blog/git',
    file: 'git.txt',
    icon: 'git',
  },
  {
    name: 'GitHub Actions',
    category: 'CI/CD',
    url: 'blog/github',
    file: 'github.txt',
    icon: 'github',
  },
  {
    name: 'Design Patterns (GoF)',
    category: 'Architecture',
    url: 'blog/gof',
    file: 'gof.txt',
    icon: 'codeBlock',
  },
  {
    name: 'JavaScript',
    category: 'Language',
    url: 'blog/javascript',
    file: 'javascript.txt',
    icon: 'javascript',
  },
  {
    name: 'Linux',
    category: 'System',
    url: 'blog/linux',
    file: 'linux.txt',
    icon: 'linux',
  },
  {
    name: 'NestJS Introduction',
    category: 'Framework',
    url: 'blog/nestjs',
    file: 'nestjs.txt',
    icon: 'nestJS',
  },
  {
    name: 'Node.js',
    category: 'Runtime',
    url: 'blog/nodejs',
    file: 'nodejs.txt',
    icon: 'nodejs',
  },
  {
    name: 'Python',
    category: 'Language',
    url: 'blog/python',
    file: 'python.txt',
    icon: 'python',
  },
  {
    name: 'Scrum',
    category: 'Methodology',
    url: 'blog/scrum',
    file: 'scrum.txt',
    icon: 'trello',
  },
  {
    name: 'SQL Introduction',
    category: 'Database',
    url: 'blog/sql',
    file: 'sql.txt',
    icon: 'database',
  },
];

export default blogList;
