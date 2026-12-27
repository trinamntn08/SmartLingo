/** Keep adapter errors outside the service's public error contract. */
export async function callProvider<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch {
    throw new Error('Provider operation failed');
  }
}
