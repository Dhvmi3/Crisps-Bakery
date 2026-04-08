// ================================
// CRIPS BAKERY — script.js
// ================================


// ================================
// 1. NAVBAR — add shadow on scroll
// ================================
const navbar = document.getElementById('navbar')

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40)
})


// ================================
// 2. SCROLL REVEAL ANIMATION
// ================================
const reveals = document.querySelectorAll(
  '.about-img-wrap, .about-text, .menu-header, ' +
  '.menu-card, .cta-inner, .order-text, .order-form'
)

reveals.forEach((el, i) => {
  el.style.opacity    = '0'
  el.style.transform  = 'translateY(28px)'
  el.style.transition = `opacity 0.7s ease ${i * 0.05}s,
                          transform 0.7s ease ${i * 0.05}s`
})

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1'
      entry.target.style.transform = 'translateY(0)'
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.1 })

reveals.forEach(el => observer.observe(el))


// ================================
// 3. HERO TITLE — fade in on load
// ================================
const heroContent = document.querySelector('.hero-content')

if (heroContent) {
  heroContent.style.opacity   = '0'
  heroContent.style.transform = 'translateY(30px)'
  heroContent.style.transition = 'opacity 1s ease 0.2s, transform 1s ease 0.2s'

  window.addEventListener('load', () => {
    heroContent.style.opacity   = '1'
    heroContent.style.transform = 'translateY(0)'
  })
}


// ================================
// 4. ORDER FORM — submit feedback
// ================================
const form = document.querySelector('.order-form')

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()

    const btn = form.querySelector('.btn-primary')
    btn.textContent = 'Order Sent!'
    btn.style.background = '#4a7c3f'
    btn.disabled = true

    setTimeout(() => {
      btn.textContent  = 'Send Order'
      btn.style.background = ''
      btn.disabled = false
      form.reset()
    }, 3000)
  })
}
