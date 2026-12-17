export function subjectText(html) {
    // TinyMCE can paste fixed widths, positioning and non-breaking spaces.
    const template = document.createElement('template')
    template.innerHTML = html
    const content = template.content
    content.querySelectorAll('style, script, noscript').forEach(node => node.remove())
    content.querySelectorAll('br, p, div, li, tr, h1, h2, h3, h4, h5, h6').forEach(node => node.after('\n'))
    content.querySelectorAll('td, th').forEach(node => node.after(' '))
    return content.textContent.replace(/[^\S\n]+/g, ' ').replace(/ *\n\s*/g, '\n').trim()
}
