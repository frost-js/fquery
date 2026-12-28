import { getWindow } from './config.js';
import { query } from './query/query.js';

let previousDollar;
let registeredWindow;

/**
 * Restores the previous $ if fQuery still owns it.
 */
export function noConflict() {
    if (registeredWindow?.$ === query) {
        registeredWindow.$ = previousDollar;
    }
    registeredWindow = null;
    previousDollar = undefined;
}

/**
 * Installs the browser aliases, preserving an existing fQuery namespace.
 */
export function registerGlobals() {
    const window = getWindow();

    if (!('fQuery' in window)) {
        window.fQuery = query;
    }
    if (window.$ !== query) {
        registeredWindow = window;
        previousDollar = window.$;
        window.$ = query;
    }
}
