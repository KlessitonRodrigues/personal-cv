const dotenv = {
  STACK_NAME: process.env.STACK_NAME || 'personal-page-blog',
  BLOG_TABLE_NAME: process.env.BLOG_TABLE_NAME || 'personal-page-blog-table',
  PASS_KEY: process.env.PASS_KEY || '',
  AWS_REGION: process.env.AWS_REGION || '',
  TEST_API_URL: process.env.TEST_API_URL || 'http://localhost:3005',
};

export default dotenv;
