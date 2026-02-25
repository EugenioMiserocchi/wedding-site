import { el } from '../lib/dom.js'
import { envelope } from '../components/envelope.js'

function saveDateCountdown(targetDate) {
  const wrap = el('div', { class: 'save-countdown' })
  const parts = {
    giorni: el('div', { class: 'save-countdown__item' }),
    ore: el('div', { class: 'save-countdown__item' }),
    minuti: el('div', { class: 'save-countdown__item' }),
  }

  Object.entries(parts).forEach(([label, node]) => {
    node.append(
      el('span', { class: 'save-countdown__value' }, '00'),
      el('span', { class: 'save-countdown__label' }, label),
    )
    wrap.appendChild(node)
  })

  const update = () => {
    const diff = Math.max(0, targetDate.getTime() - Date.now())
    const totalMinutes = Math.floor(diff / 60000)
    const days = Math.floor(totalMinutes / 1440)
    const hours = Math.floor((totalMinutes % 1440) / 60)
    const minutes = totalMinutes % 60

    parts.giorni.querySelector('.save-countdown__value').textContent = String(days)
    parts.ore.querySelector('.save-countdown__value').textContent = String(hours).padStart(2, '0')
    parts.minuti.querySelector('.save-countdown__value').textContent = String(minutes).padStart(2, '0')
  }

  update()
  window.setInterval(update, 1000)
  return wrap
}

const tiles = [
  {
    title: 'Matrimonio',
    kicker: '',
    description: '',
    href: '/details.html',
    image: '/assets/img/foto-matrimonio_2.jpg',
    variant: 'cover',
  },
  {
    title: 'Parteciperai?',
    href: '/rsvp.html',
    image: '/assets/img/tile-rsvp.jpg',
    variant: 'no-image',
  },
  {
    type: 'timeline-card',
    title: "Timeline dell'evento",
    href: '/timeline.html',
    image: '/assets/img/foto-matrimonio_5.jpg',
    variant: 'tall',
  },
  {
    type: 'save-date',
    title: 'Dettagli',
    href: '/details.html',
    image: '/assets/img/tile-details.jpg',
    variant: 'short',
  },
  {
    title: 'Dettagli',
    kicker: 'Info evento',
    href: '/details.html',
    variant: 'details-minimal',
  },
  {
    title: 'FAQs',
    href: '/faq.html',
    variant: 'faq-round',
  },
]

function tileCard(tile) {
  if (tile.type === 'save-date') {
    const targetDate = new Date(2026, 7, 29, 16, 0, 0)
    return el(
      'a',
      {
        class: 'tile tile-save-date short',
        href:
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Matrimonio%20Alessia%20e%20Matteo&dates=20260829T140000Z/20260829T220000Z&location=Villa%20Labor%2C%20Madonna%20di%20Pugliano%2044%2C%20Montecopiolo&details=Cerimonia%20ore%2016%3A00%20-%20Chiesa%20di%20San%20Raffaele%2C%20Via%20Agostino%20Codazzi%2028%2C%20Rimini',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      [
      el('div', { class: 'paper' }, [
        el('div', { class: 'invite-title' }, 'Save the Date'),
        el('div', { class: 'date-row' }, [
          el('span', { class: 'date-num' }, '29'),
          el('div', { class: 'date-meta' }, [
            el('div', { class: 'date-month' }, 'Agosto'),
            el('div', { class: 'date-year' }, '2026'),
          ]),
        ]),
        saveDateCountdown(targetDate),
      ]),
    ])
  }
  if (tile.type === 'timeline-card') {
    const img = el('img', {
      src: tile.image,
      alt: "Timeline dell'evento",
      loading: 'lazy',
    })
    img.addEventListener('error', () => {
      img.classList.add('is-hidden')
      img.parentElement?.classList.add('image-fallback')
    })

    return el('a', { class: 'tile tile-timeline-card tall', href: tile.href }, [
      el('div', { class: 'tile__media tile__media--timeline' }, img),
      el('div', { class: 'timeline-caption' }, "Timeline dell'evento"),
    ])
  }

  if (tile.variant === 'details-minimal') {
    return el('a', { class: 'tile tile-details-minimal', href: tile.href }, [
      el('div', { class: 'details-minimal__body' }, [
        el('div', { class: 'details-minimal__title' }, ['Dove e', el('br'), 'Quando']),
      ]),
    ])
  }

  if (tile.variant === 'faq-round') {
    return el('a', { class: 'tile tile-faq-round', href: tile.href }, [
      el('div', { class: 'faq-round__body' }, [
        el('div', { class: 'faq-round__calli' }, 'Clicca per le'),
        el('div', { class: 'faq-round__title' }, 'FAQS'),
      ]),
    ])
  }
  if (tile.variant === 'cover') {
    const coverImg = el('img', {
      src: tile.image,
      alt: 'Matrimonio Alessia e Matteo',
    })
    coverImg.addEventListener('error', () => {
      coverImg.classList.add('is-hidden')
      coverImg.parentElement?.classList.add('image-fallback')
    })
    return el('a', { class: 'tile tile-cover', href: tile.href }, [
      el('div', { class: 'tile__media tile__media--cover' }, coverImg),
      el('div', { class: 'tile__overlay' }, [
        el('span', { class: 'tile__overlay-title' }, 'Matrimonio'),
        el('span', { class: 'tile__overlay-subtitle' }, 'Alessia · Matteo'),
      ]),
    ])
  }

  const img = el('img', { src: tile.image, alt: tile.title })
  img.addEventListener('error', () => {
    img.classList.add('is-hidden')
    img.parentElement?.classList.add('image-fallback')
  })

  const className = tile.variant ? `tile ${tile.variant}` : 'tile'
  const body = el('div', { class: 'tile__body' }, [
    el('span', { class: 'tile__kicker' }, tile.kicker),
    el('h3', { class: 'tile__title' }, tile.title),
    el('p', { class: 'tile__text' }, tile.description),
    el('span', { class: 'tile__cta' }, 'Apri'),
  ])

  if (tile.variant === 'no-image') {
    return el('a', { class: className, href: tile.href }, [
      el('div', { class: 'tile__body' }, [
        el('h3', { class: 'tile__title' }, tile.title),
      ]),
    ])
  }

  return el('a', { class: className, href: tile.href }, [
    el('div', { class: 'tile__media' }, img),
    body,
  ])
}

export function homePage() {
  document.body.classList.add('video-envelope')
  const alreadyOpened = document.body.classList.contains('site-open')

  const landing = el('section', { class: 'landing' })
  const envelopeEl = envelope(
    () => {
      document.body.classList.remove('pre')
      document.body.classList.add('site-open')
    },
    { initiallyOpen: alreadyOpened },
  )
  landing.appendChild(envelopeEl)

  const grid = el(
    'div',
    { class: 'masonry' },
    tiles.map(tile => tileCard(tile)),
  )

  const site = el('div', { class: 'site-wrap' }, [grid])

  return el('main', { class: 'home' }, [landing, site])
}
