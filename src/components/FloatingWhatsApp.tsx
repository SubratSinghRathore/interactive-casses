import { SiWhatsapp } from 'react-icons/si'

const FloatingWhatsApp = () => {
  const phoneNumber = '8171768236'
  const whatsappMessage = encodeURIComponent('Hello! I am interested in learning more about Interactive Classes coaching center. Please share details about courses and fees.')

  return (
    <a
      href={`https://wa.me/91${phoneNumber}?text=${whatsappMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 rounded-full items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
      aria-label="Chat on WhatsApp"
      data-testid="button-whatsapp-floating"
    >
      <SiWhatsapp className="w-7 h-7 text-white" />
    </a>
  )
}

export default FloatingWhatsApp
