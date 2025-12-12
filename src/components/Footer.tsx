import { Link } from 'wouter'
import { Phone, Mail, MapPin } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'

const Footer = () => {
  const phoneNumber = '8171768236'
  const email = 'interactiveclassesedu@gmail.com'
  const whatsappMessage = encodeURIComponent('Hello! I am interested in learning more about Interactive Classes coaching center. Please share details about courses and fees.')

  return (
    <footer className="mt-auto bg-slate-900 text-white">
      <div className="container py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4" data-testid="link-footer-logo">
              <img
                src="/INTERACTIVE_CLASSES_NO_BACKGROUND.png"
                alt="Interactive Classes Logo"
                className="w-10 h-10 object-contain bg-cyan-500 rounded-md"
              />
              <span>Interactive Classes</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Quality coaching for Classes 9-12 and competitive exams. Building strong foundations for lifelong learning with practical, activity-based education.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors" data-testid="link-footer-home">Home</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-cyan-400 transition-colors" data-testid="link-footer-gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors" data-testid="link-footer-about">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors" data-testid="link-footer-contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                  data-testid="link-phone-footer"
                >
                  <Phone className="w-4 h-4" />
                  +91 {phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                  data-testid="link-email-footer"
                >
                  <Mail className="w-4 h-4" />
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/91${phoneNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-green-400 transition-colors"
                  data-testid="link-whatsapp-footer"
                >
                  <SiWhatsapp className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Kanpur, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Interactive Classes. All rights reserved.</p>
          <p>Nurturing Geniuses Since Day One</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
