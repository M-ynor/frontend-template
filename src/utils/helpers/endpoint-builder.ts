export type EndpointFunction = (...args: (string | number)[]) => string;

export type EndpointValue = string | EndpointFunction;

export type EndpointGroup<T extends Record<string, EndpointValue>> = {
  [K in keyof T]: T[K] extends (...args: infer P) => string
    ? (...args: P) => string
    : string;
};

export const createEndpointGroup = <T extends Record<string, EndpointValue>>(
  prefix: string,
  endpoints: T
): EndpointGroup<T> => {
  return Object.fromEntries(
    Object.entries(endpoints).map(([key, value]) => [
      key,
      typeof value === 'function' 
        ? (...args: (string | number)[]) => `${prefix}${value(...args)}`
        : `${prefix}${value}`
    ])
  ) as EndpointGroup<T>;
};

export const param = (path: string) => (value: string | number) => `${path}/${value}`;


export const paramWithSuffix = (path: string, suffix: string) =>
  (value: string | number) => `${path}/${value}${suffix}`;

export const multiParam = (template: string) =>
  (...values: (string | number)[]) => {
    let result = template;
    values.forEach((value, index) => {
      result = result.replace(`{${index}}`, String(value));
    });
    return result;
  };

export const getEndpointUrl = (
  endpoint: string | EndpointFunction,
  ...params: (string | number)[]
): string => {
  return typeof endpoint === 'function' ? endpoint(...params) : endpoint;
};

export const isValidEndpoint = (endpoint: string): boolean => {
  return endpoint.startsWith('/') && !endpoint.includes('//');
};

export const buildApiUrl = (
  baseUrl: string,
  endpoint: string | EndpointFunction,
  ...params: (string | number)[]
): string => {
  const path = getEndpointUrl(endpoint, ...params);
  return `${baseUrl.replace(/\/$/, '')}${path}`;
};
