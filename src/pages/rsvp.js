import { el } from '../lib/dom.js'
import { pageShell } from '../components/pageShell.js'

export function rsvpPage() {
  const form = el('form', { class: 'rsvp-form' })
  const status = el('p', { class: 'rsvp-status', role: 'status', 'aria-live': 'polite' })
  const webAppUrl =
    'https://script.google.com/macros/s/AKfycbzdLroxJVhjff4Kh_-PnHtm6Eiig97-3gZaj7FIZfHokdztrSowk64sndLTTnQzW-lF/exec'

  const field = (label, input) =>
    el('label', { class: 'field' }, [
      el('span', { class: 'field__label' }, label),
      input,
    ])

  const nameInput = el('input', {
    type: 'text',
    name: 'name',
    required: 'required',
    placeholder: 'Nome e cognome',
  })

  const attendance = el('select', { name: 'attendance' }, [
    el('option', { value: 'Si' }, 'Si'),
    el('option', { value: 'No' }, 'No'),
  ])

  const guests = el('select', { name: 'guests' }, [
    el('option', { value: '1' }, '1'),
    el('option', { value: '2' }, '2'),
    el('option', { value: '3' }, '3'),
    el('option', { value: '4' }, '4+'),
  ])

  const notes = el('textarea', {
    name: 'notes',
    rows: '4',
    placeholder: 'Note, intolleranze, richieste speciali',
  })

  const submit = el('button', { class: 'btn', type: 'submit' }, 'Conferma')

  form.append(
    field('Nome e cognome', nameInput),
    field('Parteciperai?', attendance),
    field('Numero persone', guests),
    field('Note', notes),
    submit,
  )

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const data = {
      name: nameInput.value.trim(),
      attendance: attendance.value,
      guests: guests.value,
      notes: notes.value.trim(),
    }
    const payload = new URLSearchParams({
      NomeCognome: data.name,
      Partecipazione: data.attendance || '',
      Persone: data.guests || '',
      Note: data.notes || '',
      nome: data.name,
      partecipa: data.attendance || '',
      persone: data.guests || '',
      note: data.notes || '',
    })

    submit.disabled = true
    status.textContent = 'Invio in corso...'
    try {
      await fetch(webAppUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload,
        mode: 'no-cors',
      })
      status.textContent = 'Grazie! Conferma inviata correttamente.'
      form.reset()
    } catch (error) {
      status.textContent = 'Errore durante l’invio. Riprova tra poco.'
    } finally {
      submit.disabled = false
    }
  })

  const content = el('div', { class: 'page-content' }, [
    el(
      'p',
      {},
      'Confermate la vostra presenza compilando il modulo.',
    ),
    form,
    status,
  ])

  return pageShell({
    title: 'Partecipazione',
    subtitle: 'Una conferma dolce ci aiuta a prenderci cura di voi.',
    heroSrc: '/assets/img/foto-matrimonio_3.jpg',
    heroAlt: 'Invito',
    content,
    kicker: 'Risposta gradita',
  })
}
