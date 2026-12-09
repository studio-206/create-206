/**
 * Run `fn`, retrying up to `retries` more times with exponential backoff if it throws.
 */
export async function retry<T>(
  fn: () => Promise<T>,
  { retries, minTimeout = 1000 }: { retries: number; minTimeout?: number },
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= retries) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, minTimeout * 2 ** attempt));
    }
  }
}
