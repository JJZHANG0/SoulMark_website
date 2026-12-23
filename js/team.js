const row = document.getElementById('students')
const controls = document.querySelector('.row-controls')
const [previous, next] = controls.querySelectorAll('button')

function updateControls() {
  const end = row.scrollWidth - row.clientWidth
  controls.hidden = end <= 1
  previous.disabled = row.scrollLeft <= 1
  next.disabled = row.scrollLeft >= end - 1
}

function step(direction) {
  // The last scroll position can show only part of the preceding card.
  const start = row.getBoundingClientRect().left
  const offsets = Array.from(row.children, (card) => card.getBoundingClientRect().left - start)
  if (direction < 0) offsets.reverse()
  const distance = offsets.find((offset) => direction * offset > 1)
  if (distance === undefined) return
  const reduced = document.documentElement.dataset.motion === 'off'
  row.scrollBy({ left: distance, behavior: reduced ? 'instant' : 'smooth' })
}

previous.onclick = () => step(-1)
next.onclick = () => step(1)
row.addEventListener('scroll', updateControls, { passive: true })
window.addEventListener('resize', updateControls)
updateControls()
