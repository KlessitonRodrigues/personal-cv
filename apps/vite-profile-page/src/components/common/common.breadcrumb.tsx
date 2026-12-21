import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

import { cssSize } from 'src/styles/styles.utils';

import Icons from './common.icons';

export type BreadcrumbItem = {
  label: string;
  to?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

const Container = styled.nav(
  ({ theme }) => css`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: ${cssSize(1.5)};
    width: 100%;
    font-size: ${theme.fontSize.xs};
    color: ${theme.colors.text3};
  `,
);

const Item = styled.span(
  () => css`
    display: inline-flex;
    align-items: center;
    gap: ${cssSize(1.5)};
  `,
);

const ItemLink = styled(Link)(
  ({ theme }) => css`
    color: ${theme.colors.text2};
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: ${theme.colors.main};
    }
  `,
);

const Current = styled.span(
  ({ theme }) => css`
    color: ${theme.colors.text1};
    font-weight: bold;
  `,
);

const Breadcrumb = (props: BreadcrumbProps) => {
  const { items } = props;

  return (
    <Container>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <Item key={`${item.label}-${index}`}>
            {isLast || !item.to ? (
              <Current>{item.label}</Current>
            ) : (
              <ItemLink to={item.to}>{item.label}</ItemLink>
            )}
            {!isLast && <Icons type="caretRight" size={5} />}
          </Item>
        );
      })}
    </Container>
  );
};

export default Breadcrumb;
