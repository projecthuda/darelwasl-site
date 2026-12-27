/** Take the reader to a heading, with the keyboard too. */
export function goTo(id: string) {
  const to = document.getElementById(id);
  if (!to) return;
  to.scrollIntoView();
  to.tabIndex = -1;
  to.focus({ preventScroll: true });
}

/** For a link to a heading, on a page whose address holds the answers and must stay as it is. */
export function jump(e: React.MouseEvent<HTMLAnchorElement>) {
  const { hash } = e.currentTarget;
  if (!document.querySelector(hash)) return;
  e.preventDefault();
  goTo(hash.slice(1));
}
