import { isWindow } from '@fr0st/core';
import { setContext, setWindow } from './config.js';
import $ from './fquery.js';

/**
 * Initializes the DOM context without installing browser globals.
 * @param {Window} window The window to use.
 * @param {Document} [document] The document context.
 * @returns {typeof $} The configured query function.
 */
function initialize(window, document) {
    setWindow(window);
    setContext(document || window.document);
    return $;
}

export default isWindow(globalThis) ? initialize(globalThis) : initialize;
