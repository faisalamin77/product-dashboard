import { Component, computed, input, output } from '@angular/core';

export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly currentPage = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly totalItems = input.required<number>();
  readonly pageSizeOptions = input([12, 24, 48]);

  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();

  protected readonly totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  protected readonly startItem = computed(() =>
    this.totalItems() === 0 ? 0 : (this.currentPage() - 1) * this.pageSize() + 1,
  );

  protected readonly endItem = computed(() =>
    Math.min(this.currentPage() * this.pageSize(), this.totalItems()),
  );

  // protected readonly pages = computed(() =>
  //   Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  // );

  protected readonly pages = computed<PaginationItem[]>(() => {
    const total = this.totalPages();
    const current = this.currentPage();

    // Display all pages for smaller datasets
    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    // Beginning of pagination
    if (current <= 4) {
      return [1, 2, 3, 4, 5, 'ellipsis-end', total];
    }

    // End of pagination
    if (current >= total - 3) {
      return [1, 'ellipsis-start', total - 4, total - 3, total - 2, total - 1, total];
    }

    // Middle of pagination
    return [1, 'ellipsis-start', current - 1, current, current + 1, 'ellipsis-end', total];
  });

  protected goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages() && page !== this.currentPage()) {
      this.pageChange.emit(page);
    }
  }

  protected changePageSize(value: string): void {
    const size = Number(value);

    if (this.pageSizeOptions().includes(size) && size !== this.pageSize()) {
      this.pageSizeChange.emit(size);
    }
  }
}
