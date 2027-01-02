import { useTranslation } from 'react-i18next';

import MarkdownView from 'src/components/blog/blog.markdown';
import Breadcrumb from 'src/components/common/common.breadcrumb';
import Icons from 'src/components/common/common.icons';
import { FloatingRoundedBtn } from 'src/components/common/styled/styled.buttons';
import { Card, Section } from 'src/components/common/styled/styled.containers';
import { useBlogAPI } from 'src/hooks/hook.use.blog.api';

type BlogPostProps = {
  slug?: string;
};

const BlogPost = (props: BlogPostProps) => {
  const { t } = useTranslation();
  const { slug } = props;
  const { post, loading } = useBlogAPI({ slug });

  if (!post) return null;

  return (
    <Section>
      <Card data-loading={loading ? 'true' : 'false'}>
        <Breadcrumb
          items={[{ label: t('sidebar_link_blog'), to: '/blog' }, { label: t(post.name) }]}
        />
        <MarkdownView markdown={post.content} />
        <FloatingRoundedBtn w={13} h={13} onClick={() => window.history.back()}>
          <Icons size={10} type="caretLeft" />
        </FloatingRoundedBtn>
      </Card>
    </Section>
  );
};

export default BlogPost;
