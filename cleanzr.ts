
/**
 * Cleanzr
 * Removes null, undefined, empty strings, or NaN values from an object recursively.
 */

export function cleanzr<T>(input: T): T {
  if (Array.isArray(input)) {
    return input
      .map((item) => cleanzr(item))
      .filter(
        (item) =>
          item !== null &&
          item !== undefined &&
          !(typeof item === 'string' && item.trim() === '') &&
          !(typeof item === 'number' && isNaN(item))
      ) as unknown as T;
  }

  if (typeof input === 'object' && input !== null) {
    const cleaned: Record<string, any> = {};
    Object.entries(input).forEach(([key, value]) => {
      const cleanedValue = cleanzr(value);
      if (
        cleanedValue !== null &&
        cleanedValue !== undefined &&
        !(typeof cleanedValue === 'string' && cleanedValue.trim() === '') &&
        !(typeof cleanedValue === 'number' && isNaN(cleanedValue))
      ) {
        cleaned[key] = cleanedValue;
      }
    });
    return cleaned as T;
  }

  return input;
}
