const env = import.meta.env

export const apiConfig = {
  baseUrl: env.VITE_API_URL,
};

const missingKeys = Object.entries(apiConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingKeys.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingKeys.join(', ')}`
  );
}
