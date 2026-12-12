import { expect, test } from '#test';
import { getUrlPattern } from '../../../support/urls.js';

test.describe('#ajax', () => {
    test.describe('headers', () => {
        test('performs an AJAX request with custom headers', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'Test': 'Test 1',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Test': 'Test 1',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a lowercase content-type header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'content-type': 'application/json',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'content-type': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a mixed-case content-type header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'cOnTeNt-TyPe': 'application/json',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'cOnTeNt-TyPe': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a lowercase x-requested-with header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'x-requested-with': 'Test',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-requested-with': 'Test',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a mixed-case x-requested-with header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'x-ReQuEsTeD-wItH': 'Test',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-ReQuEsTeD-wItH': 'Test',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a default content-type header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'content-type': 'application/json',
                    },
                });
                const response = await $.ajax();
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'content-type': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a default x-requested-with header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'x-requested-with': 'Test',
                    },
                });
                const response = await $.ajax();
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-requested-with': 'Test',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request overriding a default content-type header with different casing', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'Content-Type': 'text/plain',
                    },
                });
                const response = await $.ajax({
                    headers: {
                        'content-type': 'application/json',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'content-type': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request overriding a default x-requested-with header with different casing', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'X-Requested-With': 'Test 1',
                    },
                });
                const response = await $.ajax({
                    headers: {
                        'x-ReQuEsTeD-wItH': 'Test 2',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-ReQuEsTeD-wItH': 'Test 2',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request overriding a custom default header with different casing', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'X-Test': 'Test 1',
                    },
                });
                const response = await $.ajax({
                    headers: {
                        'x-test': 'Test 2',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-test': 'Test 2',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with headers from defaults and request options', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                $.setAjaxDefaults({
                    headers: {
                        'X-Default': 'Test 1',
                    },
                });
                const response = await $.ajax({
                    headers: {
                        'X-Test': 'Test 2',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Default': 'Test 1',
                        'X-Test': 'Test 2',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request using the last spelling and value of a repeated header', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    headers: {
                        'X-Test': 'Test 1',
                        'x-test': 'Test 2',
                    },
                });
                response.xhr = response.xhr.data;
                return response;
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                response: 'Test',
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-test': 'Test 2',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });
    });

    test.describe('caching', () => {
        test('performs an AJAX request without cache', async ({ page }) => {
            const response = await page.evaluate(async () => {
                const response = await $.ajax({
                    cache: false,
                });
                response.xhr = response.xhr.data;
                return response;
            });

            const match = response.xhr.url.match(/\/?_=(\d+)/);

            expect(match).toBeTruthy();
        });

        test('performs an AJAX request without cache (query string)', async ({ page }) => {
            const response = await page.evaluate(async () => {
                const response = await $.ajax({
                    url: '/?test=1',
                    cache: false,
                });
                response.xhr = response.xhr.data;
                return response;
            });

            const match = response.xhr.url.match(/\/?test=1&_=(\d+)/);

            expect(match).toBeTruthy();
        });

        test('performs an AJAX request without cache with a relative URL matching the hostname', async ({ baseURL, page }) => {
            const response = await page.evaluate(async () => {
                window.history.replaceState(null, '', '/app/');

                const response = await $.ajax({
                    url: 'localhost',
                    cache: false,
                });
                response.xhr = response.xhr.data;
                return response;
            });

            const match = response.xhr.url.match(getUrlPattern(baseURL, /\/app\/localhost\?_=(\d+)$/));

            expect(match).toBeTruthy();
        });

        test('performs an AJAX request without cache using the document base URL', async ({ baseURL, page }) => {
            const response = await page.evaluate(async () => {
                document.head.innerHTML = '<base href="/app/">';

                const response = await $.ajax({
                    url: './api?test=1',
                    cache: false,
                });
                response.xhr = response.xhr.data;
                return response;
            });

            const match = response.xhr.url.match(getUrlPattern(baseURL, /\/app\/api\?test=1&_=(\d+)$/));

            expect(match).toBeTruthy();
        });
    });
});
