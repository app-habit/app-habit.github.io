// Page behaviour that needs no framework: scroll reveals, header state, mobile menu, legal table of contents.
const $$ = <T extends Element>(s: string) => [...document.querySelectorAll<T>(s)];

const reveal = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }),
  { rootMargin: '0px 0px -10% 0px' },
);
$$('[data-reveal]').forEach((el) => reveal.observe(el));

const header = document.querySelector<HTMLElement>('.top');
const progress = document.querySelector<HTMLElement>('.read-progress');
const onScroll = () => {
  header?.classList.toggle('stuck', scrollY > 12);
  if (progress) {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = document.querySelector<HTMLButtonElement>('.menu-btn');
const setMenu = (open: boolean) => {
  toggle?.setAttribute('aria-expanded', String(open));
  header?.classList.toggle('open', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
$$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});

const links = $$<HTMLAnchorElement>('.toc a');
if (links.length) {
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter((s): s is HTMLElement => !!s);
  const mark = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top < 160).at(-1) ?? sections[0];
    links.forEach((a) => (a.hash === `#${current?.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}
