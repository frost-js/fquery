/** @import { NodeInput } from '../helpers.js'; */

import { callDomMethod, getDomProperty } from '@fr0st/core';
import { parseNodes } from '../filters.js';
import { clone } from './manipulation.js';

/**
 * Preserves browser state for moves within a connected document.
 * @param {ParentNode} parent The destination.
 * @param {Node} node The node or fragment to insert.
 * @param {Node|null} reference The following sibling, or null to append.
 */
function insertNode(parent, node, reference) {
    if (node === reference || (
        getDomProperty(node, 'parentNode') === parent &&
        getDomProperty(node, 'nextSibling') === reference
    )) {
        return;
    }

    if (
        getDomProperty(node, 'isConnected') &&
        getDomProperty(parent, 'isConnected') &&
        getDomProperty(node, 'ownerDocument') === getDomProperty(parent, 'ownerDocument') &&
        typeof getDomProperty(parent, 'moveBefore') === 'function'
    ) {
        callDomMethod(parent, 'moveBefore', node, reference);
    } else {
        callDomMethod(parent, 'insertBefore', node, reference);
    }
}

/**
 * Inserts each other node after each node.
 * @param {NodeInput} selector The input node(s), or a query selector string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
 */
export function after(selector, otherSelector) {
    // DocumentFragment and ShadowRoot nodes can not have siblings
    const nodes = parseNodes(selector, {
        node: true,
    }).filter((node) => getDomProperty(node, 'parentNode'));

    // ShadowRoot nodes can not be moved
    const others = parseNodes(otherSelector, {
        node: true,
        fragment: true,
        html: true,
    }).reverse();

    for (const [i, node] of nodes.entries()) {
        const parent = getDomProperty(node, 'parentNode');

        if (!parent) {
            continue;
        }

        let clones;
        if (i === nodes.length - 1) {
            clones = others;
        } else {
            clones = clone(others, {
                events: true,
                data: true,
                animations: true,
            });
        }

        for (const clone of clones) {
            insertNode(parent, clone, getDomProperty(node, 'nextSibling'));
        }
    }
}

/**
 * Appends each other node to each node.
 * @param {NodeInput} selector The input node(s), or a query selector string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
 */
export function append(selector, otherSelector) {
    const nodes = parseNodes(selector, {
        fragment: true,
        shadow: true,
        document: true,
    });

    // ShadowRoot nodes can not be moved
    const others = parseNodes(otherSelector, {
        node: true,
        fragment: true,
        html: true,
    });

    for (const [i, node] of nodes.entries()) {
        let clones;
        if (i === nodes.length - 1) {
            clones = others;
        } else {
            clones = clone(others, {
                events: true,
                data: true,
                animations: true,
            });
        }

        for (const clone of clones) {
            insertNode(node, clone, null);
        }
    }
}

/**
 * Appends each node to each other node.
 * @param {NodeInput} selector The input node(s), or a query selector or HTML string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector string.
 */
export function appendTo(selector, otherSelector) {
    append(otherSelector, selector);
}

/**
 * Inserts each other node before each node.
 * @param {NodeInput} selector The input node(s), or a query selector string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
 */
export function before(selector, otherSelector) {
    // DocumentFragment and ShadowRoot nodes can not have siblings
    const nodes = parseNodes(selector, {
        node: true,
    }).filter((node) => getDomProperty(node, 'parentNode'));

    // ShadowRoot nodes can not be moved
    const others = parseNodes(otherSelector, {
        node: true,
        fragment: true,
        html: true,
    });

    for (const [i, node] of nodes.entries()) {
        const parent = getDomProperty(node, 'parentNode');

        if (!parent) {
            continue;
        }

        let clones;
        if (i === nodes.length - 1) {
            clones = others;
        } else {
            clones = clone(others, {
                events: true,
                data: true,
                animations: true,
            });
        }

        for (const clone of clones) {
            insertNode(parent, clone, node);
        }
    }
}

/**
 * Inserts each node after each other node.
 * @param {NodeInput} selector The input node(s), or a query selector or HTML string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector string.
 */
export function insertAfter(selector, otherSelector) {
    after(otherSelector, selector);
}

/**
 * Inserts each node before each other node.
 * @param {NodeInput} selector The input node(s), or a query selector or HTML string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector string.
 */
export function insertBefore(selector, otherSelector) {
    before(otherSelector, selector);
}

/**
 * Prepends each other node to each node.
 * @param {NodeInput} selector The input node(s), or a query selector string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
 */
export function prepend(selector, otherSelector) {
    const nodes = parseNodes(selector, {
        fragment: true,
        shadow: true,
        document: true,
    });

    // ShadowRoot nodes can not be moved
    const others = parseNodes(otherSelector, {
        node: true,
        fragment: true,
        html: true,
    }).reverse();

    for (const [i, node] of nodes.entries()) {
        let clones;
        if (i === nodes.length - 1) {
            clones = others;
        } else {
            clones = clone(others, {
                events: true,
                data: true,
                animations: true,
            });
        }

        for (const clone of clones) {
            insertNode(node, clone, getDomProperty(node, 'firstChild'));
        }
    }
}

/**
 * Prepends each node to each other node.
 * @param {NodeInput} selector The input node(s), or a query selector or HTML string.
 * @param {NodeInput} otherSelector The other node(s), or a query selector string.
 */
export function prependTo(selector, otherSelector) {
    prepend(otherSelector, selector);
}
