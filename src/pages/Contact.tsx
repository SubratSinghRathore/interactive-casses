import { Phone, Mail, MapPin } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { Card, CardContent } from '@/components/ui/card'
import ContactForm from '@/components/ContactForm'

const phoneNumber = '8171768236'
const email = 'interactiveclassesedu@gmail.com'
const whatsappMessage = encodeURIComponent('Hello! I am interested in learning more about Interactive Classes coaching center. Please share details about courses and fees.')

const Contact = () => {
  return (
    <main className="pb-14 md:pb-0">
      <div className="container py-8 sm:py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-muted-foreground">Get in touch with us</p>
          <div className="h-1 w-24 bg-cyan-500 mx-auto rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Send us a message</h3>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Our Location</h3>
                <div className="aspect-video rounded-lg overflow-hidden border mb-4">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d446.73249381429866!2d80.3827396!3d26.3957119!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c41f4e08b9bbd%3A0xc88844b81d04a1d5!2sINTERACTIVE%20CLASSES%20COACHING%20CENTRE!5e0!3m2!1sen!2sin!4v1765279269898!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }}
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Interactive Classes Location"
                  />
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Interactive Classes Coaching Centre, Kanpur, Uttar Pradesh, India</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a
                    href={`https://wa.me/91${phoneNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                    data-testid="link-whatsapp-contact-page"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">
                      <SiWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Chat with us instantly</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                    data-testid="link-phone-contact-page"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">+91 {phoneNumber}</p>
                      <p className="text-sm text-muted-foreground">Call us directly</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent('Inquiry about Interactive Classes')}&body=${encodeURIComponent('Hello,\n\nI am interested in learning more about your coaching center.\n\nThank you.')}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                    data-testid="link-email-contact-page"
                  >
                    <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{email}</p>
                      <p className="text-sm text-muted-foreground">Email your inquiry</p>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
