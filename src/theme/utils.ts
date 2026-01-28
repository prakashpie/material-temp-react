/**
 * Simple deep merge for theme objects.
 * Merges source into target.
 */
export function deepMerge<T>(target: T, source: any): T {
    const output = { ...target };

    if (isObject(target) && isObject(source)) {
        Object.keys(source).forEach((key) => {
            const k = key as keyof T;
            if (isObject(source[k])) {
                if (!(k in target)) {
                    Object.assign(output, { [k]: source[k] });
                } else {
                    // @ts-ignore
                    output[k] = deepMerge(target[k], source[k]);
                }
            } else {
                Object.assign(output, { [k]: source[k] });
            }
        });
    }

    return output;
}

function isObject(item: any): item is object {
    return (item && typeof item === 'object' && !Array.isArray(item));
}

/**
 * Flattens a nested theme object into CSS variables.
 * Keys are joined by hyphens and camelCase is converted to kebab-case.
 * Example: { sys: { color: { primaryContainer: 'red' } } } -> { '--sys-color-primary-container': 'red' }
 */
export function flattenTheme(theme: object, prefix = '-'): Record<string, string> {
    const result: Record<string, string> = {};

    function toKebabCase(str: string) {
        return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
    }

    function recurse(current: any, prop: string) {
        if (Object(current) !== current || Array.isArray(current)) {
            result[prop] = current;
        } else {
            for (const p in current) {
                const kebabP = toKebabCase(p);
                recurse(current[p], prop ? `${prop}-${kebabP}` : `-${kebabP}`);
            }
        }
    }

    recurse(theme, prefix);
    return result;
}
