import { memo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type PropsType = {
  onNext: () => void;
  onPrevious: () => void;
  quantityPage: number;
  page: number;
  onChange: (value: number) => void;
};

function PaginationComponent({
  onNext,
  onPrevious,
  quantityPage,
  page,
  onChange,
}: PropsType) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem onClick={onPrevious}>
          <PaginationPrevious />
        </PaginationItem>
        {[...new Array(quantityPage)].map((_, index) => (
          <PaginationItem key={index} onClick={() => onChange(index + 1)}>
            <PaginationLink isActive={page === index + 1}>
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem onClick={onNext}>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export const PaginationDemo = memo(PaginationComponent);
