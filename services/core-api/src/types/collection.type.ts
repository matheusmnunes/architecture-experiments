export type CollectionResult<T> = {
  total: number;
  rows: T[];
};

export type ServiceResult<T> = CollectionResult<T> & {
  pagination: {
    start: number;
    limit: number;
  };
};

export type CollectionInsert = {
  id: number;
};

export type InsertResult<TExtra = Record<string, unknown>> =
    CollectionInsert & {
        extra?: TExtra;
    };
