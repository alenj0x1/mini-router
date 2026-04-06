type ExtractParamName<T extends string> =
  T extends `:${infer Param}/${infer Rest}`
    ? Param | ExtractParamName<Rest>
    : T extends `${infer _}/:${infer Rest}`
      ? ExtractParamName<Rest>
      : T;

export function createRouter<T extends string>(routes: {
  [A in T]: (params: { [_ in ExtractParamName<A>]: string }) => void;
}) {}
