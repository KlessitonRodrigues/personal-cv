import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Icons from 'src/components/common/common.icons';
import Text from 'src/components/common/common.text';
import { Box, Card, Section } from 'src/components/common/styled/styled.containers';
import { Column, Row } from 'src/components/common/styled/styled.flex';
import { blogList } from 'src/constants/constants.blog.list';

import { Hr } from '../common/styled/styled.divisors';
import { RouterLink } from '../common/styled/styled.link';
import { SearchBox, SearchInput } from '../common/styled/styled.search';

const BlogList = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();
  const posts = blogList(t).filter(post =>
    `${post.name} ${post.category}`.toLowerCase().includes(search),
  );

  return (
    <Section>
      <Card>
        <Row left gap={4}>
          <Icons type="notebook" size={8} />
          <Text tag="h3">Blog</Text>
        </Row>
        <Hr />
        <SearchBox>
          <Icons type="search" size={7} />
          <SearchInput
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('blog_search_placeholder')}
            aria-label={t('blog_search_placeholder')}
          />
        </SearchBox>
        <Column left gap={4}>
          {posts.map(post => (
            <RouterLink key={post.url} to={`/${post.url}`}>
              <Box>
                <Row left gap={4}>
                  <Icons size={8} type={post.icon} />
                  <Column left gap={1}>
                    <Text tag="h6">{post.name}</Text>
                    {post.category && <Text tag="small">{post.category}</Text>}
                  </Column>
                </Row>
              </Box>
            </RouterLink>
          ))}
        </Column>
      </Card>
    </Section>
  );
};

export default BlogList;
