import { useTranslation } from 'react-i18next';

import Icons from 'src/components/common/common.icons';
import Text from 'src/components/common/common.text';
import { Box, Card, Section } from 'src/components/common/styled/styled.containers';
import { Column, Row } from 'src/components/common/styled/styled.flex';
import { blogList } from 'src/constants/constants.blog.list';

import { Hr } from '../common/styled/styled.divisors';
import { RouterLink } from '../common/styled/styled.link';

const BlogList = () => {
  const { t } = useTranslation();
  return (
    <Section>
      <Card>
        <Row left gap={4}>
          <Icons type="notebook" size={8} />
          <Text tag="h3">Blog</Text>
        </Row>
        <Hr />
        <Column left gap={4}>
          {blogList(t).map(post => (
            <RouterLink to={`/${post.url}`}>
              <Box key={post.url}>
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
