import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { config } from './config';

const TRANSIENT_NETWORK_ERRORS = new Set(['ENOTFOUND', 'EAI_AGAIN', 'ECONNRESET', 'ETIMEDOUT']);
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 500;

type RetriableConfig = InternalAxiosRequestConfig & { retryCount?: number };

export const httpClient = axios.create({
  baseURL: config.apiUrl,
  timeout: config.timeout,
});

httpClient.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as RetriableConfig | undefined;
  const isTransient = !error.response && TRANSIENT_NETWORK_ERRORS.has(error.code ?? '');

  if (!request || !isTransient || (request.retryCount ?? 0) >= MAX_RETRIES) {
    throw error;
  }

  const attempt = (request.retryCount ?? 0) + 1;
  request.retryCount = attempt;
  await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS * attempt));
  return httpClient.request(request);
});
