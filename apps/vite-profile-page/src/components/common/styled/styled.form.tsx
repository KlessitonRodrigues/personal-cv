import styled, { css } from 'styled-components';

import { cssSize } from 'src/styles/styles.utils';

import { RoundedBtnMain } from './styled.buttons';

export const FormField = styled.label(
  ({ theme }) => css`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: ${cssSize(1.5)};
    color: ${theme.colors.text2};
    font-size: ${theme.fontSize.sm};
    font-weight: 600;
  `,
);

export const FormInput = styled.input(
  ({ theme }) => css`
    width: 100%;
    padding: ${cssSize(2.5)} ${cssSize(3)};
    background-color: ${theme.colors.bg2};
    color: ${theme.colors.text1};
    border: ${theme.border.sm};
    border-radius: ${theme.radius.sm};
    outline: none;
    font-family: inherit;
    font-size: ${theme.fontSize.sm};
    transition: border-color 0.2s;

    &::placeholder {
      color: ${theme.colors.text4};
    }

    &:focus {
      border-color: ${theme.colors.main};
    }
  `,
);

export const FormTextArea = styled.textarea(
  ({ theme }) => css`
    width: 100%;
    min-height: ${cssSize(120)};
    padding: ${cssSize(3)};
    resize: vertical;
    background-color: ${theme.colors.bg2};
    color: ${theme.colors.text1};
    border: ${theme.border.sm};
    border-radius: ${theme.radius.sm};
    outline: none;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: ${theme.fontSize.sm};
    line-height: 1.5;
    transition: border-color 0.2s;

    &::placeholder {
      color: ${theme.colors.text4};
    }

    &:focus {
      border-color: ${theme.colors.main};
    }
  `,
);

export const FormPreview = styled.div(
  ({ theme }) => css`
    width: 100%;
    padding: ${cssSize(4)};
    background-color: ${theme.colors.bg2};
    border: ${theme.border.sm};
    border-radius: ${theme.radius.sm};
  `,
);

export const FormActionButton = styled(RoundedBtnMain)(
  () => css`
    width: fit-content;
    min-width: ${cssSize(32)};
    padding: 0 ${cssSize(4)};
  `,
);

export const FormDeleteButton = styled(FormActionButton)(
  ({ theme }) => css`
    background-color: ${theme.colors.red};
    color: ${theme.colors.mainText};
  `,
);

export const FormError = styled.span(
  ({ theme }) => css`
    color: ${theme.colors.red};
    font-size: ${theme.fontSize.xs};
    font-weight: 500;
  `,
);

export const FormFeedback = styled.p<{ $error?: boolean }>(
  ({ theme, $error }) => css`
    color: ${$error ? theme.colors.red : theme.colors.green};
    font-size: ${theme.fontSize.sm};
  `,
);
