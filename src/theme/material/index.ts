import { Theme } from '../types';
import { reference, system } from './colors';
import { shapes } from './shapes';
import { typography } from './typography';
import { button } from './components/button';

export const materialTheme: Theme = {
    ref: {
        palette: reference,
    },
    sys: {
        color: system,
        shape: shapes,
        typescale: typography,
    },
    comp: {
        button,
    },
};
