type EnumType = Record<string, string | number>;

export type Context = {
  search?: {
    value: string;
    properties: string;
  };

  //filters?: Record<string, string | number | boolean | null>;
  filters?: EnumType;
  sort?: Array<{ property: string; direction: 'ASC' | 'DESC'; }>;

  pagination?: {
    start: number;
    limit: number;
  };
};

export type InsertContext<T> = {
    body: T
};

// Entrada do service
export type UpdateContext<T> = {
    id: number;
    body: T;
    filters?: Context['filters'];
};