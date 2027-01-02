import styled, { css } from 'styled-components';

import Icons from 'src/components/common/common.icons';
import Text from 'src/components/common/common.text';
import { RoundedBtnMain } from 'src/components/common/styled/styled.buttons';
import { Row } from 'src/components/common/styled/styled.flex';
import { cssSize } from 'src/styles/styles.utils';

const StickyRow = styled(Row)(
  () => css`
    position: sticky;
    bottom: ${cssSize(4)};
    z-index: 10;
  `,
);

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination = (props: PaginationProps) => {
  const { page, totalPages, onPageChange } = props;
  const safeTotalPages = Math.max(1, totalPages);
  const isFirst = page <= 1;
  const isLast = page >= safeTotalPages;

  return (
    <StickyRow left gap={6}>
      <RoundedBtnMain
        w={12}
        h={12}
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={isFirst}
        aria-label="Previous page"
      >
        <Icons type="caretLeft" size={8} />
      </RoundedBtnMain>
      <Text tag="strong">
        {page} - {safeTotalPages}
      </Text>
      <RoundedBtnMain
        w={12}
        h={12}
        type="button"
        onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
        disabled={isLast}
        aria-label="Next page"
      >
        <Icons type="caretRight" size={8} />
      </RoundedBtnMain>
      <RoundedBtnMain
        w={12}
        h={12}
        type="button"
        onClick={() => onPageChange(safeTotalPages)}
        disabled={isLast}
        aria-label="Last page"
      >
        <Icons type="caretEnd" size={8} />
      </RoundedBtnMain>
    </StickyRow>
  );
};

export default Pagination;
