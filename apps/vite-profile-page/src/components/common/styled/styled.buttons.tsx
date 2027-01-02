import styled, { css } from 'styled-components';

import { IStyledProps, cssSize } from 'src/styles/styles.utils';

export const RoundedBtn = styled.button<IStyledProps>(
  ({ theme, w, h }) => css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${cssSize(w || 10)};
    height: ${cssSize(h || 10)};
    background-color: ${theme.colors.bg1};
    color: ${theme.colors.text1};
    border-radius: ${theme.radius.sm};
    border: ${theme.border.sm};
    transition: opacity 0.1s;

    &:hover {
      opacity: 0.6;
    }

    &:disabled {
      opacity: 0.4;
      cursor: default;
      pointer-events: none;
    }
  `,
);

export const RoundedBtnMain = styled(RoundedBtn)(
  ({ theme }) => css`
    background-color: ${theme.colors.main};
    color: ${theme.colors.mainText};
  `,
);

export const FloatingRoundedBtn = styled(RoundedBtnMain)(
  ({ theme }) => css`
    position: sticky;
    bottom: ${cssSize(10)};
    align-self: flex-start;
    z-index: 10;
    border-radius: ${theme.radius.sm};
    box-shadow: ${theme.shadow.lg};
    transition:
      transform 0.2s ease-out,
      opacity 0.1s;

    &:hover {
      opacity: 1;
      transform: translateY(-2px);
    }
  `,
);

export const OutlineBtn = styled.div<IStyledProps>(
  ({ theme, w }) => css`
    width: ${w ?? 'fit-content'};
    display: flex;
    justify-content: center;
    align-items: center;
    gap: ${cssSize(2)};
    color: ${theme.colors.text1};
    cursor: pointer;

    &:hover {
      color: ${theme.colors.main};
    }
  `,
);

export const OutlineBtnTransparent = styled(RoundedBtn)(
  ({ theme }) => css`
    background-color: transparent;
    color: ${theme.colors.mainText};
    border: ${theme.border.sm};
  `,
);

export const ColorBtn = styled.div<{ color: string }>(
  ({ theme, color }) => css`
    width: ${cssSize(8)};
    height: ${cssSize(6)};
    background-color: ${color};
    color: ${theme.colors.mainText};
    box-shadow: ${theme.shadow.sm};
  `,
);
