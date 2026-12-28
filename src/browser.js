import { isWindow } from '@fr0st/core';
import fQuery from './index.js';

if (isWindow(globalThis)) {
    fQuery.registerGlobals();
}

export default fQuery;
