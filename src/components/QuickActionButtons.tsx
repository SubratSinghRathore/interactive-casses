import { Phone, Mail } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'

const QuickActionButtons = () => {
  const phoneNumber = '8171768236'
  const email = 'interactiveclassesedu@gmail.com'
  const whatsappMessage = encodeURIComponent('Hello! I am interested in learning more about Interactive Classes coaching center. Please share details about courses and fees.')
  const emailSubject = encodeURIComponent('Inquiry about Interactive Classes Coaching')
  const emailBody = encodeURIComponent('Hello,\n\nI am interested in learning more about your coaching center. Please share details about:\n- Available courses\n- Fee structure\n- Batch timings\n\nThank you.')

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background border-t shadow-lg">
      <div className="grid grid-cols-3 h-14">
        <a
          href={`https://wa.me/91${phoneNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-green-500 text-white active:bg-green-600 transition-colors"
          data-testid="button-whatsapp-quick"
        >
          <SiWhatsapp className="w-5 h-5" />
          <span className="text-xs font-medium">WhatsApp</span>
        </a>
        <a
          href={`tel:${phoneNumber}`}
          className="flex flex-col items-center justify-center gap-1 bg-blue-500 text-white active:bg-blue-600 transition-colors"
          data-testid="button-call-quick"
        >
          <Phone className="w-5 h-5" />
          <span className="text-xs font-medium">Call</span>
        </a>
        <a
          href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
          className="flex flex-col items-center justify-center gap-1 bg-red-500 text-white active:bg-red-600 transition-colors"
          data-testid="button-email-quick"
        >
          <Mail className="w-5 h-5" />
          <span className="text-xs font-medium">Email</span>
        </a>
      </div>
    </div>
  )
}

export default QuickActionButtons
