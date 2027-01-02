import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import Icons from 'src/components/common/common.icons';
import Pagination from 'src/components/common/common.pagination';
import Text from 'src/components/common/common.text';
import { Box, Card, Section } from 'src/components/common/styled/styled.containers';
import { Column, Row } from 'src/components/common/styled/styled.flex';
import { useBlogAPI } from 'src/hooks/hook.use.blog.api';

import { Hr } from '../common/styled/styled.divisors';
import { RouterLink } from '../common/styled/styled.link';
import { SearchBox, SearchInput } from '../common/styled/styled.search';

const BlogList = () => {
  const { t } = useTranslation();
  const { query, page, data, posts, loading, handleSearch, setPage } = useBlogAPI();

  const postList = useMemo(
    () =>
      posts.map(post => (
        <RouterLink key={post.id} to={loading ? '#' : `/${post.url}`}>
          <Box data-loading={loading ? 'true' : 'false'}>
            <Row left gap={4}>
              <Icons size={8} type={post.icon} />
              <Column left gap={1}>
                <Text tag="h6">{t(post.name)}</Text>
                {post.category && <Text tag="small">{t(post.category)}</Text>}
              </Column>
            </Row>
          </Box>
        </RouterLink>
      )),
    [posts, loading, t],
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
            onChange={e => handleSearch(e.target.value)}
            placeholder={t('blog_search_placeholder')}
            aria-label={t('blog_search_placeholder')}
          />
        </SearchBox>
        <Column left gap={4}>
          {postList}
        </Column>
        <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />
      </Card>
    </Section>
  );
};

export default BlogList;
