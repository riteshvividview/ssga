/**
 * Next keeps visited pages in the document, hidden with `display: none`. Anything that searches the
 * whole document must leave those out, or a hidden page's colours and text get mixed into this one.
 */
export const isShown = (el: Element) => el.getClientRects().length > 0;
