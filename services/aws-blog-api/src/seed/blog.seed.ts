import '../config/dotenv'; // sort-imports-ignore

import * as fs from 'fs';
import * as path from 'path';

import { BlogModel, BlogPostInput } from '../aws/lambdas/blog/blog.model';

const blogFilesPath = path.resolve(__dirname, '../../../../apps/vite-profile-page/src/public/blog');
const readBlogContent = (file: string) => fs.readFileSync(path.join(blogFilesPath, file), 'utf8');

const blogSeed: BlogPostInput[] = [
  {
    name: 'blog_javascript',
    category: 'blog_category_language',
    url: 'blog/javascript',
    content: readBlogContent('javascript.txt'),
    icon: 'javascript',
  },
  {
    name: 'blog_typescript',
    category: 'blog_category_language',
    url: 'blog/typescript',
    content: readBlogContent('typescript.txt'),
    icon: 'typescript',
  },
  {
    name: 'blog_react',
    category: 'blog_category_framework',
    url: 'blog/react',
    content: readBlogContent('react.txt'),
    icon: 'react',
  },
  {
    name: 'blog_nextjs',
    category: 'blog_category_framework',
    url: 'blog/nextjs',
    content: readBlogContent('nextjs.txt'),
    icon: 'nextJS',
  },
  {
    name: 'blog_sql',
    category: 'blog_category_database',
    url: 'blog/sql',
    content: readBlogContent('sql.txt'),
    icon: 'database',
  },
  {
    name: 'blog_docker',
    category: 'blog_category_cloud',
    url: 'blog/docker',
    content: readBlogContent('docker.txt'),
    icon: 'docker',
  },
  {
    name: 'blog_aws',
    category: 'blog_category_cloud',
    url: 'blog/aws',
    content: readBlogContent('aws.txt'),
    icon: 'aws',
  },
  {
    name: 'blog_claude_code',
    category: 'blog_category_ai',
    url: 'blog/claude-notes',
    content: readBlogContent('claude.notes.txt'),
    icon: 'claude',
  },
  {
    name: 'blog_ai_agents',
    category: 'blog_category_ai',
    url: 'blog/ai-agents',
    content: readBlogContent('ai-agents.txt'),
    icon: 'openAI',
  },
  {
    name: 'blog_clojure',
    category: 'blog_category_language',
    url: 'blog/clojure',
    content: readBlogContent('clojure.txt'),
    icon: 'clojure',
  },
  {
    name: 'blog_csharp',
    category: 'blog_category_language',
    url: 'blog/csharp',
    content: readBlogContent('csharp.txt'),
    icon: 'csharp',
  },
  {
    name: 'blog_python',
    category: 'blog_category_language',
    url: 'blog/python',
    content: readBlogContent('python.txt'),
    icon: 'python',
  },
  {
    name: 'blog_dotnet',
    category: 'blog_category_framework',
    url: 'blog/dotnet',
    content: readBlogContent('dotnet.txt'),
    icon: 'dotnet',
  },
  {
    name: 'blog_english',
    category: 'Language',
    url: 'blog/english',
    content: readBlogContent('english.txt'),
    icon: 'language',
  },
  {
    name: 'blog_git',
    category: 'blog_category_cloud',
    url: 'blog/git',
    content: readBlogContent('git.txt'),
    icon: 'git',
  },
  {
    name: 'blog_github',
    category: 'blog_category_cloud',
    url: 'blog/github',
    content: readBlogContent('github.txt'),
    icon: 'github',
  },
  {
    name: 'blog_design_patterns',
    category: 'blog_category_methodology',
    url: 'blog/gof',
    content: readBlogContent('gof.txt'),
    icon: 'graph',
  },
  {
    name: 'blog_mongodb',
    category: 'blog_category_database',
    url: 'blog/mongodb',
    content: readBlogContent('mongodb.txt'),
    icon: 'mongoDb',
  },
  {
    name: 'blog_linux',
    category: 'blog_category_system',
    url: 'blog/linux',
    content: readBlogContent('linux.txt'),
    icon: 'linux',
  },
  {
    name: 'blog_data_cience',
    category: 'blog_category_language',
    url: 'blog/data-science',
    content: readBlogContent('data.science.txt'),
    icon: 'notebook',
  },
  {
    name: 'blog_regex',
    category: 'blog_category_general',
    url: 'blog/regex',
    content: readBlogContent('regex.txt'),
    icon: 'textDocument',
  },
  {
    name: 'blog_html',
    category: 'blog_category_language',
    url: 'blog/html',
    content: readBlogContent('html.txt'),
    icon: 'html',
  },
  {
    name: 'blog_css',
    category: 'blog_category_language',
    url: 'blog/css',
    content: readBlogContent('css.txt'),
    icon: 'css',
  },
  {
    name: 'blog_colors',
    category: 'blog_category_general',
    url: 'blog/colors',
    content: readBlogContent('colors.txt'),
    icon: 'css',
  },
  {
    name: 'blog_markdown',
    category: 'blog_category_language',
    url: 'blog/markdown',
    content: readBlogContent('markdown.txt'),
    icon: 'textDocument',
  },
  {
    name: 'blog_nestjs',
    category: 'blog_category_framework',
    url: 'blog/nestjs',
    content: readBlogContent('nestjs.txt'),
    icon: 'nestJS',
  },
  {
    name: 'blog_nodejs',
    category: 'blog_category_language',
    url: 'blog/nodejs',
    content: readBlogContent('nodejs.txt'),
    icon: 'nodejs',
  },
  {
    name: 'blog_scrum',
    category: 'blog_category_methodology',
    url: 'blog/scrum',
    content: readBlogContent('scrum.txt'),
    icon: 'trello',
  },
];

const seed = async () => {
  const blogModel = new BlogModel();
  const existing = await blogModel.findAll();
  const existingUrls = new Set(existing.map(post => post.url));

  let created = 0;
  for (const post of blogSeed) {
    if (existingUrls.has(post.url)) continue;
    await blogModel.create(post);
    created++;
  }

  console.log(`Seed completed: ${created} created, ${blogSeed.length - created} skipped`);
};

seed().catch(error => {
  console.error(error);
  process.exit(1);
});
