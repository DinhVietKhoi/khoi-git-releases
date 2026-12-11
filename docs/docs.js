const links = [...document.querySelectorAll('.toc a')]
const sections = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean)

const markActive = () => {
  const offset = 120
  let current = sections[0]
  for (const section of sections) {
    if (section.getBoundingClientRect().top - offset <= 0) current = section
  }
  links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current?.id}`))
}

document.addEventListener('scroll', markActive, { passive: true })
markActive()
