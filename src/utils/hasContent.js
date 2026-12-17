// Rich-text editors can save empty paragraphs containing breaks or spaces.
export function hasContent(html) {
    return typeof html === 'string' && html
        .replace(/<!--[\s\S]*?-->|<[^>]*>/g, '')
        .replace(/&(?:nbsp|#0*160|#x0*a0);|[\u200b\ufeff]/gi, '')
        .trim().length > 0;
}
