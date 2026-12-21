import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

export const RouterLink = styled(Link)(
  ({}) => css`
    display: block;
    margin: auto;
    width: 100%;
    text-decoration: none;

    &:hover {
      opacity: 0.8;
    }
  `,
);
