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
    

export type MutationResultData = {
  affectedRows: number;
};

export type MutationResult<TExtra = Record<string, unknown>> =
    MutationResultData & {
        extra?: TExtra;
    };
