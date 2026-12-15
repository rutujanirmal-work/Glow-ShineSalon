// Version 3: one shared "Your bill" for the whole page. Any section can add
// or remove a look; the Lookbook Wall shows the list and books it all in
// one WhatsApp message. Items: { id, name, price }.
import { useSyncExternalStore } from 'react'

let items = []
const subs = new Set()
const emit = () => subs.forEach((f) => f())

export const bill = {
  toggle(item) {
    items = items.some((x) => x.id === item.id) ? items.filter((x) => x.id !== item.id) : [...items, item]
    emit()
  },
  remove(id) {
    items = items.filter((x) => x.id !== id)
    emit()
  },
}

const subscribe = (f) => {
  subs.add(f)
  return () => subs.delete(f)
}
export const useBill = () => useSyncExternalStore(subscribe, () => items)
