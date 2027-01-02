const form = document.querySelector('#message-form')
form.addEventListener('submit', async event => {
  event.preventDefault()
  const button = form.querySelector('button')
  if (button.disabled) return
  const status = form.querySelector('output')
  const fields = Object.fromEntries(new FormData(form))
  if (!fields.name.trim() || !fields.message.trim()) {
    status.textContent = 'Please enter a name and a message.'
    return
  }
  button.disabled = true
  status.textContent = 'Sending…'
  try {
    const response = await fetch(form.action, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(fields), signal:AbortSignal.timeout(15000)
    })
    if (!response.ok || !(await response.json()).saved) throw new Error()
    form.reset()
    status.textContent = 'Thanks for getting in touch. Your message was received.'
  } catch {
    status.textContent = 'I couldn’t confirm delivery. Please try again or use the email link above.'
  } finally { button.disabled = false }
})
