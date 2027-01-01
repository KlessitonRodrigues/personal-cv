import '../config/dotenv'; // sort-imports-ignore

import { BlogModel, BlogPostInput } from '../aws/lambdas/blog/blog.model';

const blogSeed: BlogPostInput[] = [
  {
    name: 'blog_javascript',
    category: 'blog_category_language',
    url: 'blog/javascript',
    file: 'javascript.txt',
    icon: 'javascript',
  },
  {
    name: 'blog_typescript',
    category: 'blog_category_language',
    url: 'blog/typescript',
    file: 'typescript.txt',
    icon: 'typescript',
  },
  {
    name: 'blog_react',
    category: 'blog_category_framework',
    url: 'blog/react',
    file: 'react.txt',
    icon: 'react',
  },
  {
    name: 'blog_nextjs',
    category: 'blog_category_framework',
    url: 'blog/nextjs',
    file: 'nextjs.txt',
    icon: 'nextJS',
  },
  {
    name: 'blog_sql',
    category: 'blog_category_database',
    url: 'blog/sql',
    file: 'sql.txt',
    icon: 'database',
  },
  {
    name: 'blog_docker',
    category: 'blog_category_cloud',
    url: 'blog/docker',
    file: 'docker.txt',
    icon: 'docker',
  },
  {
    name: 'blog_aws',
    category: 'blog_category_cloud',
    url: 'blog/aws',
    file: 'aws.txt',
    icon: 'aws',
  },
  {
    name: 'blog_claude_code',
    category: 'blog_category_ai',
    url: 'blog/claude-notes',
    file: 'claude.notes.txt',
    icon: 'claude',
  },
  {
    name: 'blog_ai_agents',
    category: 'blog_category_ai',
    url: 'blog/ai-agents',
    file: 'ai-agents.txt',
    icon: 'openAI',
  },
  {
    name: 'blog_clojure',
    category: 'blog_category_language',
    url: 'blog/clojure',
    file: 'clojure.txt',
    icon: 'clojure',
  },
  {
    name: 'blog_csharp',
    category: 'blog_category_language',
    url: 'blog/csharp',
    file: 'csharp.txt',
    icon: 'csharp',
  },
  {
    name: 'blog_python',
    category: 'blog_category_language',
    url: 'blog/python',
    file: 'python.txt',
    icon: 'python',
  },
  {
    name: 'blog_dotnet',
    category: 'blog_category_framework',
    url: 'blog/dotnet',
    file: 'dotnet.txt',
    icon: 'dotnet',
  },
  {
    name: 'blog_english',
    category: 'Language',
    url: 'blog/english',
    file: 'english.txt',
    icon: 'language',
  },
  {
    name: 'blog_git',
    category: 'blog_category_cloud',
    url: 'blog/git',
    file: 'git.txt',
    icon: 'git',
  },
  {
    name: 'blog_github',
    category: 'blog_category_cloud',
    url: 'blog/github',
    file: 'github.txt',
    icon: 'github',
  },
  {
    name: 'blog_design_patterns',
    category: 'blog_category_methodology',
    url: 'blog/gof',
    file: 'gof.txt',
    icon: 'graph',
  },
  {
    name: 'blog_mongodb',
    category: 'blog_category_database',
    url: 'blog/mongodb',
    file: 'mongodb.txt',
    icon: 'mongoDb',
  },
  {
    name: 'blog_linux',
    category: 'blog_category_system',
    url: 'blog/linux',
    file: 'linux.txt',
    icon: 'linux',
  },
  {
    name: 'blog_data_cience',
    category: 'blog_category_language',
    url: 'blog/data-science',
    file: 'data.science.txt',
    icon: 'notebook',
  },
  {
    name: 'blog_regex',
    category: 'blog_category_general',
    url: 'blog/regex',
    file: 'regex.txt',
    icon: 'textDocument',
  },
  {
    name: 'blog_html',
    category: 'blog_category_language',
    url: 'blog/html',
    file: 'html.txt',
    icon: 'html',
  },
  {
    name: 'blog_css',
    category: 'blog_category_language',
    url: 'blog/css',
    file: 'css.txt',
    icon: 'css',
  },
  {
    name: 'blog_colors',
    category: 'blog_category_general',
    url: 'blog/colors',
    file: 'colors.txt',
    icon: 'css',
  },
  {
    name: 'blog_markdown',
    category: 'blog_category_language',
    url: 'blog/markdown',
    file: 'markdown.txt',
    icon: 'textDocument',
  },
  {
    name: 'blog_nestjs',
    category: 'blog_category_framework',
    url: 'blog/nestjs',
    file: 'nestjs.txt',
    icon: 'nestJS',
  },
  {
    name: 'blog_nodejs',
    category: 'blog_category_language',
    url: 'blog/nodejs',
    file: 'nodejs.txt',
    icon: 'nodejs',
  },
  {
    name: 'blog_scrum',
    category: 'blog_category_methodology',
    url: 'blog/scrum',
    file: 'scrum.txt',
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
