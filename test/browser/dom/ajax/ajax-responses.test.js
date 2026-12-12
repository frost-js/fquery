import { expect, test } from '#test';

test.describe('#ajax', () => {
    test.describe('callbacks', () => {
        test('works with beforeSend callback', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                let result;
                await $.ajax({
                    beforeSend: (xhr) => {
                        result = {
                            ...xhr.data,
                        };
                    },
                });
                return result;
            })).toEqual({
                async: true,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                method: 'GET',
                url: new URL('/', baseURL).href,
            });
        });

        test('works with afterSend callback', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                let result;
                await $.ajax({
                    afterSend: (xhr) => {
                        result = {
                            ...xhr.data,
                        };
                    },
                });
                return result;
            })).toEqual({
                async: true,
                body: null,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                method: 'GET',
                url: new URL('/', baseURL).href,
            });
        });

        test('works with onProgress callback', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                let result;
                await $.ajax({
                    onProgress: (progress, xhr, event) => {
                        result = {
                            progress,
                            xhr: { ...xhr.data },
                            event,
                        };
                    },
                });
                return result;
            })).toEqual({
                event: {
                    isTrusted: false,
                    loaded: 500,
                    total: 1000,
                },
                progress: 0.5,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('works with onUploadProgress callback', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                let result;
                await $.ajax({
                    onUploadProgress: (progress, xhr, event) => {
                        result = {
                            progress,
                            xhr: { ...xhr.data },
                            event,
                        };
                    },
                });
                return result;
            })).toEqual({
                event: {
                    isTrusted: false,
                    loaded: 5000,
                    total: 10000,
                },
                progress: 0.5,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });
    });

    test.describe('cancellation', () => {
        test('can be cancelled', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax();
                    ajax.cancel();
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                reason: 'Request was cancelled',
                status: 200,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('can be cancelled with a custom reason', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax();
                    ajax.cancel('Custom reason');
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                reason: 'Custom reason',
                status: 200,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('can be cancelled without rejecting', async ({ page }) => {
            expect(await page.evaluate(async () => {
                let rejected = false;
                const ajax = $.ajax({
                    rejectOnCancel: false,
                });
                ajax.catch(() => {
                    rejected = true;
                });
                ajax.cancel();
                await Promise.resolve();
                return rejected;
            })).toBe(false);
        });

        test('can be aborted from afterSend callback', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    await $.ajax({
                        afterSend: (xhr) => {
                            xhr.abort();
                        },
                    });
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                reason: 'Request was cancelled',
                status: 200,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('can be aborted from afterSend callback without rejecting', async ({ page }) => {
            expect(await page.evaluate(async () => {
                let rejected = false;
                const ajax = $.ajax({
                    rejectOnCancel: false,
                    afterSend: (xhr) => {
                        xhr.abort();
                    },
                });
                ajax.catch(() => {
                    rejected = true;
                });
                await Promise.resolve();
                return rejected;
            })).toBe(false);
        });
    });

    test.describe('failures', () => {
        test('throws on XHR error', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax();
                    ajax.xhr.forceError = true;
                    ajax.xhr.status = null;
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                status: null,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('throws on XHR error (local)', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax({
                        isLocal: true,
                    });
                    ajax.xhr.forceError = true;
                    ajax.xhr.status = 0;
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                status: 0,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('throws on timeout', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax();
                    ajax.xhr.ontimeout(new Event('timeout'));
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                status: 200,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    url: new URL('/', baseURL).href,
                },
            });
        });

        test('throws on status error', async ({ baseURL, page }) => {
            expect(await page.evaluate(async () => {
                try {
                    const ajax = $.ajax();
                    ajax.xhr.status = 400;
                    await ajax;
                    return false;
                } catch (error) {
                    error.xhr = error.xhr.data;
                    return error;
                }
            })).toEqual({
                event: {
                    isTrusted: false,
                },
                status: 400,
                xhr: {
                    async: true,
                    body: null,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    method: 'GET',
                    status: 400,
                    url: new URL('/', baseURL).href,
                },
            });
        });
    });
});
