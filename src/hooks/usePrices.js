import { useState } from 'react'

const KEY = 'pandharpuri-prices'
const canEdit = new URLSearchParams(window.location.search).has('edit')

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}

// ?edit मोडमधील बदल फक्त या ब्राउझरमध्ये राहतात
export default function usePrices() {
  const [saved, setSaved] = useState(() => (canEdit ? load() : {}))
  function save(next) {
    setSaved(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage blocked */ }
  }
  return {
    canEdit,
    priceOf: (item) => saved[item.id] ?? item.price,
    setPrice: (id, value) => save({ ...saved, [id]: value }),
    reset: () => save({}),
  }
}
