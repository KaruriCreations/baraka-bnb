// Booking request form: price estimate, Airbnb availability (when configured),
// and sending the request by WhatsApp or by email (Formspree).

type Range = { start: string; end: string }
type HomeInfo = { name: string; price: number }

const form = document.getElementById('booking-form') as HTMLFormElement
const HOMES: Record<string, HomeInfo> = JSON.parse(form.dataset.homes!)
const WHATSAPP = form.dataset.whatsapp!
const FORMSPREE = form.dataset.formspree!

const checkin = form.querySelector<HTMLInputElement>('#checkin')!
const checkout = form.querySelector<HTMLInputElement>('#checkout')!
const guests = form.querySelector<HTMLSelectElement>('#guests')!
const summary = document.getElementById('summary')!
const availabilityBox = document.getElementById('availability')!
const errorBox = document.getElementById('form-error')!
const successBox = document.getElementById('form-success')!

const DAY = 86_400_000
const toISO = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
const parse = (iso: string) => new Date(`${iso}T00:00:00`)
const pretty = (iso: string) =>
  parse(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
const money = (n: number) => `KSh ${n.toLocaleString('en-KE')}`

const selectedHome = () => (form.querySelector<HTMLInputElement>('input[name="home"]:checked')?.value ?? 'cozy')
const homesFor = (v: string) => (v === 'both' ? Object.keys(HOMES) : [v])
const nights = () =>
  checkin.value && checkout.value ? Math.round((parse(checkout.value).getTime() - parse(checkin.value).getTime()) / DAY) : 0

// ---------- dates ----------
const today = toISO(new Date())
checkin.min = today
checkout.min = toISO(new Date(Date.now() + DAY))

checkin.addEventListener('change', () => {
  if (!checkin.value) return
  const next = toISO(new Date(parse(checkin.value).getTime() + DAY))
  checkout.min = next
  if (!checkout.value || checkout.value <= checkin.value) checkout.value = next
  update()
})
checkout.addEventListener('change', update)

// ---------- guests follow the home choice ----------
function syncGuests() {
  const max = selectedHome() === 'both' ? 4 : 2
  const current = Number(guests.value)
  guests.innerHTML = Array.from({ length: max }, (_, i) => i + 1)
    .map((n) => `<option value="${n}">${n} guest${n > 1 ? 's' : ''}</option>`)
    .join('')
  guests.value = String(Math.min(current || 2, max))
}

form.querySelectorAll<HTMLInputElement>('input[name="home"]').forEach((r) =>
  r.addEventListener('change', () => {
    syncGuests()
    loadAvailability()
    update()
  }),
)

// "Check dates" buttons on each home card pre-select that home
document.querySelectorAll<HTMLElement>('[data-pick-home]').forEach((a) =>
  a.addEventListener('click', () => {
    const radio = form.querySelector<HTMLInputElement>(`input[name="home"][value="${a.dataset.pickHome}"]`)
    if (radio) {
      radio.checked = true
      radio.dispatchEvent(new Event('change'))
    }
    setTimeout(() => checkin.focus({ preventScroll: true }), 600)
  }),
)

// ---------- availability from Airbnb ----------
const booked: Record<string, Range[] | null> = {}

async function loadAvailability() {
  const ids = homesFor(selectedHome())
  await Promise.all(
    ids.map(async (id) => {
      if (id in booked) return
      try {
        const res = await fetch(`/api/availability?home=${id}`)
        const data = await res.json()
        booked[id] = data.configured ? data.booked : null
      } catch {
        booked[id] = null
      }
    }),
  )
  update()
}

const overlaps = (r: Range, start: string, end: string) => r.start < end && r.end > start

function availabilityMessage(): { html: string; clash: boolean } | null {
  const ids = homesFor(selectedHome())
  const feeds = ids.map((id) => booked[id])
  if (feeds.some((f) => f == null)) return null // not configured: say nothing, Rosaline confirms
  if (!checkin.value || !checkout.value || nights() < 1) {
    const upcoming = ids
      .flatMap((id) => (booked[id] ?? []).map((r) => ({ ...r, id })))
      .sort((a, b) => a.start.localeCompare(b.start))
      .slice(0, 4)
    if (!upcoming.length) return { html: '✓ No upcoming bookings. Most dates are open.', clash: false }
    return {
      html:
        '<strong>Already booked:</strong> ' +
        upcoming.map((r) => `${pretty(r.start)} → ${pretty(r.end)}${ids.length > 1 ? ` (${HOMES[r.id].name})` : ''}`).join(', '),
      clash: false,
    }
  }
  const clashes = ids.filter((id) => (booked[id] ?? []).some((r) => overlaps(r, checkin.value, checkout.value)))
  if (!clashes.length) return { html: '✓ These dates look free on the calendar.', clash: false }
  return {
    html: `✕ ${clashes.map((id) => HOMES[id].name).join(' and ')} ${clashes.length > 1 ? 'are' : 'is'} already booked for some of these nights. Try other dates${ids.length === 1 ? ' or the other home' : ''}.`,
    clash: true,
  }
}

// ---------- summary ----------
function update() {
  const n = nights()
  const ids = homesFor(selectedHome())
  if (n > 0) {
    const perNight = ids.reduce((sum, id) => sum + HOMES[id].price, 0)
    summary.classList.remove('hidden')
    summary.innerHTML = `
      <div class="flex items-center justify-between gap-3">
        <span>${money(perNight)} × ${n} night${n > 1 ? 's' : ''}${ids.length > 1 ? ' (both homes)' : ''}</span>
        <strong class="font-display text-lg text-forest">${money(perNight * n)}</strong>
      </div>
      <p class="mt-1 text-xs text-muted">${pretty(checkin.value)} → ${pretty(checkout.value)} · estimate, confirmed by your host</p>`
  } else {
    summary.classList.add('hidden')
  }

  const msg = availabilityMessage()
  availabilityBox.classList.toggle('hidden', !msg)
  if (msg) {
    availabilityBox.innerHTML = msg.html
    availabilityBox.classList.toggle('border-clay/40', msg.clash)
    availabilityBox.classList.toggle('text-clay-600', msg.clash)
  }
}

// ---------- validation + sending ----------
function fail(message: string, field?: HTMLElement | null) {
  successBox.classList.add('hidden')
  errorBox.textContent = message
  errorBox.classList.remove('hidden')
  field?.focus()
  return false
}

function validate() {
  errorBox.classList.add('hidden')
  const name = form.querySelector<HTMLInputElement>('#name')!
  const phone = form.querySelector<HTMLInputElement>('#phone')!
  const email = form.querySelector<HTMLInputElement>('#email')!
  if (!checkin.value) return fail('Please choose a check-in date.', checkin)
  if (!checkout.value || nights() < 1) return fail('Please choose a check-out date after check-in.', checkout)
  if (checkin.value < today) return fail('Check-in can’t be in the past.', checkin)
  if (!name.value.trim()) return fail('Please add your name.', name)
  if (phone.value.replace(/\D/g, '').length < 9) return fail('Please add a phone or WhatsApp number we can reach you on.', phone)
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return fail('Please check your email address.', email)
  const msg = availabilityMessage()
  if (msg?.clash) return fail('Those dates are already booked. Please pick other dates.', checkin)
  return true
}

function requestText() {
  const data = new FormData(form)
  const ids = homesFor(selectedHome())
  const n = nights()
  const perNight = ids.reduce((sum, id) => sum + HOMES[id].price, 0)
  const lines = [
    `Hi Rosaline, I'd like to book ${ids.map((id) => HOMES[id].name).join(' + ')}.`,
    ``,
    `📅 ${pretty(checkin.value)} → ${pretty(checkout.value)} (${n} night${n > 1 ? 's' : ''})`,
    `👥 ${data.get('guests')} guest${Number(data.get('guests')) > 1 ? 's' : ''}${data.get('pet') ? ' + a pet' : ''}`,
    `💰 Estimate: ${money(perNight * n)}`,
    ``,
    `Name: ${String(data.get('name')).trim()}`,
    `Phone: ${String(data.get('phone')).trim()}`,
  ]
  if (data.get('email')) lines.push(`Email: ${data.get('email')}`)
  if (String(data.get('notes') ?? '').trim()) lines.push(``, `Note: ${String(data.get('notes')).trim()}`)
  return lines.join('\n')
}

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (!validate()) return
  const via = (e.submitter as HTMLButtonElement | null)?.value ?? 'whatsapp'
  const text = requestText()

  if (via === 'whatsapp') {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    successBox.textContent = 'WhatsApp is opening with your request typed in. Just press send.'
    successBox.classList.remove('hidden')
    return
  }

  const button = e.submitter as HTMLButtonElement
  const label = button.innerHTML
  button.disabled = true
  button.textContent = 'Sending…'
  try {
    const data = new FormData(form)
    data.set('home', homesFor(selectedHome()).map((id) => HOMES[id].name).join(' + '))
    data.set('nights', String(nights()))
    data.set('summary', text)
    data.set('_subject', `Booking request: ${data.get('home')} (${pretty(checkin.value)})`)
    if (data.get('email')) data.set('_replyto', String(data.get('email')))
    const res = await fetch(FORMSPREE, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
    if (!res.ok) throw new Error()
    successBox.textContent = 'Request sent! Rosaline will get back to you shortly, usually within the hour.'
    successBox.classList.remove('hidden')
    errorBox.classList.add('hidden')
    form.reset()
    syncGuests()
    update()
  } catch {
    fail('Your request could not be sent by email. Please use WhatsApp or call instead.')
  } finally {
    button.disabled = false
    button.innerHTML = label
  }
})

syncGuests()
loadAvailability()
