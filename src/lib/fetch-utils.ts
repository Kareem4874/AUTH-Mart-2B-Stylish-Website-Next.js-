/**
 * Fetch with timeout utility
 * Wraps the native fetch API with timeout functionality using AbortController
 */

interface FetchWithTimeoutOptions extends RequestInit {
  timeout?: number; // timeout in milliseconds
}

export async function fetchWithTimeout(
  url: string, 
  options: FetchWithTimeoutOptions = {}
): Promise<Response> {
  // Default timeout of 10 seconds
  const { timeout = 10000, ...fetchOptions } = options;

  // Create an AbortController instance
  const controller = new AbortController();

  // Set up the timeout
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    // Perform the fetch with the abort signal
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    });

    // Clear the timeout if the request completes successfully
    clearTimeout(timeoutId);

    return response;
  } catch (error) {
    // Clear the timeout in case of error
    clearTimeout(timeoutId);

    // Check if the error is due to timeout
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error(`Request timeout after ${timeout}ms: ${url}`);
      }
    }

    // Re-throw other errors
    throw error;
  }
}

/**
 * Retry logic for failed requests
 */
export async function fetchWithRetry(
  url: string,
  options: FetchWithTimeoutOptions & { retries?: number; retryDelay?: number } = {}
): Promise<Response> {
  const { retries = 3, retryDelay = 1000, ...fetchOptions } = options;

  for (let i = 0; i < retries; i++) {
    try {
      return await fetchWithTimeout(url, fetchOptions);
    } catch (error) {
      if (i === retries - 1) {
        throw error; // Throw error on last retry
      }

      console.warn(`Retry ${i + 1}/${retries} for ${url} after ${retryDelay}ms`);
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, retryDelay * (i + 1)));
    }
  }

  throw new Error('All retries failed');
}