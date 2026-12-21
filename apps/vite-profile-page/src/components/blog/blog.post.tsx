import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import MarkdownView from 'src/components/blog/blog.markdown';
import Breadcrumb from 'src/components/common/common.breadcrumb';
import Icons from 'src/components/common/common.icons';
import Loading from 'src/components/common/common.loading';
import { FloatingRoundedBtn } from 'src/components/common/styled/styled.buttons';
import { Card, Section } from 'src/components/common/styled/styled.containers';
import blogList from 'src/constants/constants.blog.list';

const blogFiles = Object.entries(
  import.meta.glob<string>('/src/public/blog/*.txt', {
    query: '?raw',
    import: 'default',
  }),
).map(([path, load]) => ({
  name: path.split('/').pop() ?? '',
  load,
}));

type BlogPostProps = {
  slug?: string;
};

const BlogPost = (props: BlogPostProps) => {
  const { t } = useTranslation();
  const { slug } = props;

  const post = blogList(t).find(item => item.url.split('/').pop() === slug);
  const loader = post ? blogFiles.find(file => file.name === post.file)?.load : undefined;

  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setContent('');

    if (!loader) {
      setLoading(false);
      return;
    }

    loader()
      .then(text => {
        if (active) setContent(text);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loader]);

  if (!post) return null;

  return (
    <Section>
      <Card>
        <Breadcrumb
          items={[{ label: t('sidebar_link_blog'), to: '/blog' }, { label: post.name }]}
        />
        <MarkdownView markdown={content} />
        <Loading show={loading} type="icon" />
        <FloatingRoundedBtn w={13} h={13} onClick={() => window.history.back()}>
          <Icons size={10} type="caretLeft" />
        </FloatingRoundedBtn>
      </Card>
    </Section>
  );
};

export default BlogPost;
