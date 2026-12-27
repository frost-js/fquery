/**
 * Merges headers case-insensitively, preserving the last value and spelling.
 * @param {...(Record<string, string>|null|undefined)} sources The header collections, in precedence order.
 * @returns {Record<string, string>} The merged headers.
 */
export function mergeHeaders(...sources) {
    const headers = new Map();

    for (const source of sources) {
        for (const [key, value] of Object.entries(source || {})) {
            headers.set(key.toLowerCase(), [key, value]);
        }
    }

    return Object.fromEntries(headers.values());
}
