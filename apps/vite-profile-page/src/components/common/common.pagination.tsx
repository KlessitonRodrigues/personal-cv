import styled, { css } from 'styled-components';

import Icons from 'src/components/common/common.icons';
import Text from 'src/components/common/common.text';
import { RoundedBtn } from 'src/components/common/styled/styled.buttons';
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
    <StickyRow left gap={4}>
      <RoundedBtn
        w={16}
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={isFirst}
        aria-label="Previous page"
      >
        <Icons type="caretLeft" size={7} />
      </RoundedBtn>
      <Text tag="small">
        {page}/{safeTotalPages}
      </Text>
      <RoundedBtn
        w={16}
        type="button"
        onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
        disabled={isLast}
        aria-label="Next page"
      >
        <Icons type="caretRight" size={7} />
      </RoundedBtn>
      <RoundedBtn
        w={16}
        type="button"
        onClick={() => onPageChange(safeTotalPages)}
        disabled={isLast}
        aria-label="Last page"
      >
        <Icons type="caretEnd" size={7} />
      </RoundedBtn>
    </StickyRow>
  );
};

export default Pagination;
