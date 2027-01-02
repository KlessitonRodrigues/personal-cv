import styled, { css } from 'styled-components';

import { cssSize } from 'src/styles/styles.utils';

export const SelectBox = styled.label(
  ({ theme }) => css`
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: ${cssSize(1.5)};
    color: ${theme.colors.text2};
    font-size: ${theme.fontSize.sm};
    font-weight: 600;
  `,
);

export const Select = styled.select(
  ({ theme }) => css`
    width: 100%;
    border: 0;
    outline: 0;
    appearance: none;
    background: transparent;
    padding: ${cssSize(3)} ${cssSize(2)};
    color: ${theme.colors.text2};
    font-size: ${theme.fontSize.sm};
    font-weight: 600;
    cursor: pointer;

    &::-webkit-scrollbar {
      width: ${cssSize(2)};
    }

    &::-webkit-scrollbar-track {
      background: ${theme.colors.bg1};
    }

    &::-webkit-scrollbar-thumb {
      background: ${theme.colors.gray};
      border-radius: 2px;
    }

    &::-webkit-scrollbar-thumb:hover {
      background: ${theme.colors.white};
    }
  `,
);

export const SelectTitle = styled.div(
  () => css`
    width: 100%;
  `,
);

export const SelectItem = styled.option(
  ({ theme }) => css`
    background-color: ${theme.colors.bg1};
    color: ${theme.colors.text1};
    font-family: inherit;
    font-weight: bold;
  `,
);

export const SelectTrigger = styled.button(
  ({ theme }) => css`
    width: 100%;
    min-height: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: ${cssSize(2)};
    padding: ${cssSize(2.5)} ${cssSize(3)};
    color: ${theme.colors.text1};
    font-size: ${theme.fontSize.sm};
    font-weight: 500;
    background-color: ${theme.colors.bg2};
    border: ${theme.border.sm};
    border-radius: ${theme.radius.sm};
    outline: 0;
    cursor: pointer;
    transition: border-color 0.2s;

    &:focus-visible,
    &:hover {
      border-color: ${theme.colors.main};
    }

    &:disabled {
      opacity: 0.6;
      cursor: default;
    }
  `,
);

export const SelectItemsList = styled.ul<{ open: boolean }>(
  ({ theme, open }) => css`
    position: absolute;
    top: calc(100% + ${cssSize(1)});
    left: 0;
    width: 100%;
    max-height: ${cssSize(48)};
    margin: 0;
    padding: ${cssSize(1)};
    list-style: none;
    overflow: auto;
    border: ${theme.border.sm};
    border-radius: ${theme.radius.sm};
    box-shadow: ${theme.shadow.md};
    background-color: ${theme.colors.bg1};
    z-index: 2;
    display: ${open ? 'block' : 'none'};
  `,
);

export const SelectListItem = styled.li<{ active?: boolean }>(
  ({ theme, active }) => css`
    padding: ${cssSize(2)} ${cssSize(3)};
    border-radius: ${theme.radius.sm};
    color: ${active ? theme.colors.main : theme.colors.text1};
    background-color: ${active ? `${theme.colors.main}22` : 'transparent'};
    cursor: pointer;

    &:hover {
      background-color: ${theme.colors.bg3};
    }
  `,
);
