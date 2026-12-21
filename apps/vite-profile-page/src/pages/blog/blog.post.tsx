import { useParams } from 'react-router-dom';

import BlogPost from 'src/components/blog/blog.post';
import Page from 'src/components/common/common.page';

const BlogPostPage = () => {
  const { slug } = useParams();

  return (
    <Page>
      <BlogPost slug={slug} />
    </Page>
  );
};

export default BlogPostPage;
