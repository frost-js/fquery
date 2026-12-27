/** @import { ElementInput } from '../helpers.js'; */

import { callDomMethod, camelCase, getDomProperty, isFragment, merge } from '@fr0st/core';
import { parseNode, parseNodes } from '../filters.js';
import { parseData, parseDataset } from '../helpers.js';
import { removeNode } from '../manipulation/manipulation.js';

/**
 * @typedef {Record<string, *>} AttributeValues
 */

/**
 * Gets attribute value(s) for the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} [attribute] The attribute name.
 * @returns {string|null|Record<string, string|null>|undefined} The attribute value, all attributes, or `undefined` if no element matches.
 */
export function getAttribute(selector, attribute) {
    const node = parseNode(selector);

    if (!node) {
        return;
    }

    if (attribute) {
        return callDomMethod(node, 'getAttribute', attribute);
    }

    return Object.fromEntries(
        merge([], getDomProperty(node, 'attributes'))
            .map((attribute) => [attribute.nodeName, attribute.nodeValue]),
    );
}

/**
 * Gets dataset value(s) for the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} [key] The dataset key.
 * @returns {*|undefined} The dataset value, all dataset values, or `undefined` if no element matches.
 */
export function getDataset(selector, key) {
    const node = parseNode(selector);

    if (!node) {
        return;
    }

    if (key) {
        key = camelCase(key);

        const dataset = getDomProperty(node, 'dataset');

        return Object.hasOwn(dataset, key) ?
            parseDataset(dataset[key]) :
            undefined;
    }

    return Object.fromEntries(
        Object.entries(getDomProperty(node, 'dataset'))
            .map(([key, value]) => [key, parseDataset(value)]),
    );
}

/**
 * Gets the HTML contents of the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @returns {string|undefined} The HTML contents, or `undefined` if no element matches.
 */
export function getHtml(selector) {
    const node = parseNode(selector);

    if (!node) {
        return;
    }

    return getDomProperty(node, 'innerHTML');
}

/**
 * Gets a property value for the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} property The property name.
 * @returns {*|undefined} The property value, or `undefined` if no element matches.
 */
export function getProperty(selector, property) {
    const node = parseNode(selector);

    if (!node) {
        return;
    }

    return node[property];
}

/**
 * Reads selected values in document order, including disabled options.
 * @param {ElementInput} selector The select element(s) or a query selector.
 * @returns {string[]|undefined} The first select's values, or undefined for a missing or non-select node.
 */
export function getSelectedValues(selector) {
    const node = parseNode(selector);
    if (!node || getDomProperty(node, 'localName') !== 'select') {
        return;
    }

    const options = getDomProperty(node, 'selectedOptions');
    return Array.from(options, (option) => getDomProperty(option, 'value'));
}

/**
 * Gets the text contents of the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @returns {string|null|undefined} The text contents, or `undefined` if no element matches.
 */
export function getText(selector) {
    const node = parseNode(selector);

    if (!node) {
        return;
    }

    return getDomProperty(node, 'textContent');
}

/**
 * Gets the value property of the first node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @returns {*|undefined} The value, or `undefined` if no element matches.
 */
export function getValue(selector) {
    return getProperty(selector, 'value');
}

/**
 * Removes an attribute from each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} attribute The attribute name.
 */
export function removeAttribute(selector, attribute) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        callDomMethod(node, 'removeAttribute', attribute);
    }
}

/**
 * Removes a dataset value from each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} key The dataset key.
 */
export function removeDataset(selector, key) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        key = camelCase(key);

        delete getDomProperty(node, 'dataset')[key];
    }
}

/**
 * Removes a property from each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} property The property name.
 */
export function removeProperty(selector, property) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        delete node[property];
    }
}

/**
 * Sets an attribute value for each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string|AttributeValues} attribute The attribute name, or an object containing attributes.
 * @param {*} [value] The attribute value.
 */
export function setAttribute(selector, attribute, value) {
    const nodes = parseNodes(selector);

    const attributes = parseData(attribute, value);

    for (const [key, value] of Object.entries(attributes)) {
        for (const node of nodes) {
            callDomMethod(node, 'setAttribute', key, value);
        }
    }
}

/**
 * Sets a dataset value for each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string|Record<string, *>} key The dataset key, or an object containing dataset values.
 * @param {*} [value] The dataset value.
 */
export function setDataset(selector, key, value) {
    const nodes = parseNodes(selector);

    const dataset = parseData(key, value, { json: true });

    for (let [key, value] of Object.entries(dataset)) {
        key = camelCase(key);
        for (const node of nodes) {
            getDomProperty(node, 'dataset')[key] = value;
        }
    }
}

/**
 * Sets the HTML contents of each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} html The HTML contents.
 */
export function setHtml(selector, html) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        const content = getDomProperty(node, 'content');
        const target = isFragment(content) ?
            content :
            node;
        const childNodes = merge([], getDomProperty(target, 'children'));

        for (const child of childNodes) {
            removeNode(child);
        }

        node.innerHTML = html;
    }
}

/**
 * Sets a property value for each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string|Record<string, *>} property The property name, or an object containing properties.
 * @param {*} [value] The property value.
 */
export function setProperty(selector, property, value) {
    const nodes = parseNodes(selector);

    const properties = parseData(property, value);

    for (const [key, value] of Object.entries(properties)) {
        for (const node of nodes) {
            node[key] = value;
        }
    }
}

/**
 * Selects matching options without dispatching events. An empty selection clears the control.
 * @param {ElementInput} selector The select element(s) or a query selector.
 * @param {Array<string|number>} values The selected values.
 */
export function setSelectedValues(selector, values) {
    const selected = new Set(values.map(String));

    for (const node of parseNodes(selector)) {
        if (getDomProperty(node, 'localName') !== 'select') {
            continue;
        }

        const multiple = getDomProperty(node, 'multiple');
        node.selectedIndex = -1;
        for (const option of getDomProperty(node, 'options')) {
            if (selected.has(getDomProperty(option, 'value'))) {
                option.selected = true;
                if (!multiple) {
                    break;
                }
            }
        }
    }
}

/**
 * Sets the text contents of each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} text The text contents.
 */
export function setText(selector, text) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        const childNodes = merge([], getDomProperty(node, 'children'));

        for (const child of childNodes) {
            removeNode(child);
        }

        node.textContent = text;
    }
}

/**
 * Sets the value property of each node.
 * @param {ElementInput} selector The input node(s), or a query selector string.
 * @param {string} value The value.
 */
export function setValue(selector, value) {
    const nodes = parseNodes(selector);

    for (const node of nodes) {
        node.value = value;
    }
}
