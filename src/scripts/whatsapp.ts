import { BUSINESS } from '../data/site'

/** wa.me link that opens a chat with the host, message already typed */
export function whatsappLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`
}
