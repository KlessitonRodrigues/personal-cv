import styled, { css } from 'styled-components';

import { cssSize, screenSize } from 'src/styles/styles.utils';

export const SearchBox = styled.label(
  ({ theme }) => css`
    width: 50%;
    display: flex;
    align-items: center;
    gap: ${cssSize(4)};
    color: ${theme.colors.text3};

    .icon {
      color: ${theme.colors.main};
    }

    @media (max-width: ${screenSize.laptopS}px) {
      width: 100%;
    }
  `,
);

export const SearchInput = styled.input(
  ({ theme }) => css`
    flex: 1;
    border: 0;
    border-bottom: ${theme.border.sm};
    outline: 0;
    background: transparent;
    padding-bottom: ${cssSize(1)};
    color: ${theme.colors.text2};
    font-family: inherit;
    font-size: ${theme.fontSize.md};
    transition: border-color 0.3s;

    &::placeholder {
      color: ${theme.colors.text4};
    }

    &:focus {
      border-bottom-color: ${theme.colors.main};
    }
  `,
);
