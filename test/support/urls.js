/**
 * Creates a pattern for an absolute URL using the test server's origin.
 * @param {string} baseURL The test server URL.
 * @param {RegExp} pattern The path and query pattern.
 * @returns {RegExp} The absolute URL pattern.
 */
export function getUrlPattern(baseURL, pattern) {
    const origin = new URL(baseURL).origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return new RegExp(`^${origin}${pattern.source}`, pattern.flags);
}
