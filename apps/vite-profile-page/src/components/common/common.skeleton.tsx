import styled, { css } from 'styled-components';

import { IStyledProps, cssSize } from 'src/styles/styles.utils';

type SkeletonProps = IStyledProps & {
  loading?: boolean;
  circle?: boolean;
};

const SkeletonBase = styled.div<SkeletonProps>(
  ({ theme, w, h, circle }) => css`
    width: ${cssSize(w ?? '100%')};
    height: ${h ? cssSize(h) : theme.fontSize.md};
    flex-shrink: 0;
    border-radius: ${circle ? theme.radius.full : theme.radius.sm};
    background-color: ${theme.colors.bg3};
  `,
);

export const Skeleton = ({ loading = true, ...props }: SkeletonProps) => (
  <SkeletonBase data-loading={loading ? 'true' : 'false'} {...props} />
);

export default Skeleton;
