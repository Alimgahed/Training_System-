export function isConnectionRefused(error: unknown) {
  const failure = error as { response?: { status?: number; headers?: Record<string, unknown> } } | null;
  return failure?.response?.status === 502 &&
    failure.response.headers?.['x-training-proxy-error'] === 'connection-refused';
}

export function retryRead(count: number, error: unknown) {
  if (count >= 1 || isConnectionRefused(error)) return false;
  const status = (error as { response?: { status?: number } } | null)?.response?.status;
  return !status || status >= 500;
}
