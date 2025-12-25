export interface Pagination<T> {
  page: number;
  limit: number;
  count: number;
  nextPage: boolean;
  data: T[];
}
