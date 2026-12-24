// The name comes into focus letter by letter. Screen readers use its aria-label.
const title = document.querySelector('h1')
title.replaceChildren(...[...title.textContent].map((letter, i) => {
  const span = document.createElement('span')
  span.className = 'l'
  span.setAttribute('aria-hidden', 'true')
  span.style.setProperty('--i', i)
  span.textContent = letter
  return span
}))

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue
    e.target.classList.add('in')
    seen.unobserve(e.target)
  }
}, { rootMargin: '0px 0px -8% 0px' })
document.querySelectorAll('h1, [data-blur]').forEach((el) => seen.observe(el))
document.querySelectorAll('.about').forEach((about) =>
  about.querySelectorAll('[data-blur]').forEach((el, i) => el.style.setProperty('--i', i)))

// Whichever part crosses the middle of the screen sets the page's colors.
const looks = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) document.documentElement.dataset.look = e.target.dataset.look
}, { rootMargin: '-50% 0px -50% 0px' })
document.querySelectorAll('main [data-look]').forEach((el) => looks.observe(el))
