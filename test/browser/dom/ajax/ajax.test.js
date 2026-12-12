import { expect, test } from '#test';

test.describe('#ajax', () => {
    test('performs an AJAX request', async ({ baseURL, page }) => {
        expect(await page.evaluate(async () => {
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
                    'X-Requested-With': 'XMLHttpRequest',
                },
                method: 'GET',
                status: 200,
                url: new URL('/', baseURL).href,
            },
        });
    });

    test.describe('URL resolution', () => {
        test('performs an AJAX request with URL', async ({ page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    url: '/test',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: '/test',
                },
            });
        });

        test('performs an AJAX request with a relative URL and data', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                window.history.replaceState(null, '', '/app/');

                const response = await $.ajax({
                    url: './api',
                    data: {
                        test1: 'Test 1',
                        test2: 'Test 2',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/app/api?test1=Test+1&test2=Test+2', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a relative URL matching the hostname and data', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                window.history.replaceState(null, '', '/app/');

                const response = await $.ajax({
                    url: 'localhost',
                    data: {
                        test1: 'Test 1',
                        test2: 'Test 2',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/app/localhost?test1=Test+1&test2=Test+2', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with a relative URL and data using the document base URL', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                document.head.innerHTML = '<base href="/app/">';

                const response = await $.ajax({
                    url: './api',
                    data: {
                        test1: 'Test 1',
                        test2: 'Test 2',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/app/api?test1=Test+1&test2=Test+2', baseURL).href,
                },
            });
        });
    });

    test.describe('request options', () => {
        test('performs an AJAX request with method', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    method: 'POST',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'POST',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('normalizes the request method', async ({ page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    method: 'get',
                });
                return response.xhr.data.method;
            })).toBe('GET');
        });

        test('performs an AJAX request with content type', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    contentType: 'text/plain',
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
                        'Content-Type': 'text/plain',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with response type', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    responseType: 'json',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    responseType: 'json',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with MIME type', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    mimeType: 'text/plain',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    mimeType: 'text/plain',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with username', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    username: 'test',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    username: 'test',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with password', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    password: 'test',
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    password: 'test',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request with timeout', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    timeout: 1000,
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
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 200,
                    timeout: 1000,
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('performs an AJAX request (local)', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                const response = await $.ajax({
                    isLocal: true,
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
                    },
                    method: 'GET',
                    status: 200,
                    url: new URL('/', baseURL).href,
                },
            });
        });
    });
});
