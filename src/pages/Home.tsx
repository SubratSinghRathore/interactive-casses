import { Link } from 'wouter'
import { ImageGallery } from '@/components/ImageGallery'
import { Phone, Mail, GraduationCap, BookOpen, Award, Users, CheckCircle, Target, Lightbulb, Brain } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ContactForm from '@/components/ContactForm'

const galleryImages = [
  { url: "/img_1.jpeg", caption: "Classroom Session", date: "Interactive Learning" },
  { url: "/img_2.jpeg", caption: "Student Activities", date: "Practical Education" },
  { url: "/img_3.jpeg", caption: "Teaching Moments", date: "Expert Faculty" },
  { url: "/img_4.jpeg", caption: "Study Environment", date: "Modern Facilities" },
  { url: "/img_5.jpeg", caption: "Student Engagement", date: "Active Participation" },
  { url: "/img_6.jpeg", caption: "Learning Together", date: "Collaborative Learning" },
  { url: "/img_7.jpeg", caption: "Success Stories", date: "Achievement" },
]

const courses = [
  {
    title: "Classes 1-8",
    description: "Comprehensive coaching for primary students with focus on internal and board exams",
    subjects: ["Mathematics", "Science", "English", "Social Studies"],
    icon: GraduationCap,
    color: "from-green-500 to-green-600"
  },
  {
    title: "Classes 9-12",
    description: "Comprehensive coaching for senior secondary students with focus on board exams",
    subjects: ["Mathematics", "Science", "English", "Social Studies"],
    icon: GraduationCap,
    color: "from-blue-500 to-blue-600"
  },
  {
    title: "SSC Exams",
    description: "Complete preparation for Staff Selection Commission examinations",
    subjects: ["Reasoning", "Quantitative Aptitude", "English", "General Knowledge"],
    icon: BookOpen,
    color: "from-green-500 to-green-600"
  },
  {
    title: "Railway NTPC",
    description: "Targeted coaching for Railway Non-Technical Popular Categories",
    subjects: ["General Awareness", "Mathematics", "Reasoning", "Current Affairs"],
    icon: Award,
    color: "from-orange-500 to-orange-600"
  },
  {
    title: "UP Police",
    description: "Specialized training for Uttar Pradesh Police recruitment exams",
    subjects: ["Hindi", "General Knowledge", "Reasoning", "Numerical Ability"],
    icon: Users,
    color: "from-purple-500 to-purple-600"
  }
]

const phoneNumber = '8171768236'
const email = 'interactiveclassesedu@gmail.com'
const whatsappMessage = encodeURIComponent('Hello! I am interested in learning more about Interactive Classes coaching center. Please share details about courses and fees.')

const Home = () => {
  return (
    <main className="pb-14 md:pb-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2aDZ2LTZoLTZ2NnptLTYgNmg2di02aC02djZ6bTYgMGg2di02aC02djZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>

        <div className="container py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="text-center animate-fadeIn">
            <div className="inline-flex items-center gap-2 bg-cyan-500/20 text-cyan-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <GraduationCap className="w-4 h-4" />
              NEP 2020 Aligned Education
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Welcome to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                INTERACTIVE CLASSES
              </span>
            </h1>
            <p className="text-cyan-400 font-medium text-lg mb-4">
              Geniuses Are Not Born, They Are Nurtured!
            </p>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Quality coaching for Classes 1-12 and competitive exams including SSC, Railway NTPC, and UP Police. Experience practical, activity-based learning for lifelong success.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <a
                href={`https://wa.me/91${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-green-500 hover:bg-green-600"
                data-testid="button-whatsapp-hero"
              >
                <SiWhatsapp className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a href={`tel:${phoneNumber}`} className="btn" data-testid="button-call-hero">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <Link href="/contact" className="btn-outline border-white/30 text-white hover:bg-white hover:text-slate-900" data-testid="button-inquiry-hero">
                <Mail className="w-5 h-5" />
                Send Inquiry
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white">500+</div>
                <div className="text-xs text-gray-400">Students</div>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white">95%</div>
                <div className="text-xs text-gray-400">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white">10+</div>
                <div className="text-xs text-gray-400">Years Exp</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      <div className="container py-10 sm:py-12">
        {/* About Us Section */}
        <section className="mb-12 sm:mb-16" id="about">
          <div className="text-center mb-8">
            <h2 className="section-title">About Us</h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto rounded" />
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground mb-6 text-center">
              At INTERACTIVE CLASSES, we believe that true learning happens when students experience concepts, not just memorize them. That's why we focus on a practical, activity-based learning approach that helps students understand subjects deeply and apply knowledge confidently.
            </p>

            <p className="text-muted-foreground mb-6 text-center">
              Aligned with the vision of NEP 2020, we emphasize:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Conceptual Clarity</h4>
                  <p className="text-sm text-muted-foreground">Deep understanding over rote learning</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                <Target className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Skill-Based Education</h4>
                  <p className="text-sm text-muted-foreground">Practical skills for real-world success</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                <Brain className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Critical Thinking</h4>
                  <p className="text-sm text-muted-foreground">Developing analytical mindset</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                <Lightbulb className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Real-Life Application</h4>
                  <p className="text-sm text-muted-foreground">Learning that matters beyond exams</p>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-center">
              Our teaching methods are designed to make education engaging, interactive, and meaningful. With experienced faculty, a supportive environment, and modern learning tools, we aim to nurture students who are not only academically strong but also ready for the future.
            </p>

            <p className="text-center mt-6 font-semibold text-foreground italic">
              At INTERACTIVE CLASSES, we don't just teach — We inspire, guide, and build strong foundations for lifelong learning.
            </p>
          </div>
        </section>

        {/* Courses Section */}
        <section className="mb-12 sm:mb-16" id="courses">
          <div className="text-center mb-8">
            <h2 className="section-title">Our Courses</h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="hover-lift" data-testid={`card-course-${index}`}>
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center text-white mb-4`}>
                    <course.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{course.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {course.subjects.map((subject, idx) => (
                      <span key={idx} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                        {subject}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section className="mb-12 sm:mb-16" id="gallery">
          <div className="text-center mb-8">
            <h2 className="section-title">Our Gallery</h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto rounded" />
          </div>
          <ImageGallery images={galleryImages} columns={4} />
          <div className="text-center mt-6">
            <Link href="/gallery" data-testid="link-view-gallery">
              <Button variant="outline" data-testid="button-view-gallery">View Full Gallery</Button>
            </Link>
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-12 sm:mb-16" id="contact">
          <div className="text-center mb-8">
            <h2 className="section-title">Contact Us</h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Send us a message</h3>
                <ContactForm />
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Find Us</h3>
                  <div className="aspect-video rounded-lg overflow-hidden border">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d446.73249381429866!2d80.3827396!3d26.3957119!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c41f4e08b9bbd%3A0xc88844b81d04a1d5!2sINTERACTIVE%20CLASSES%20COACHING%20CENTRE!5e0!3m2!1sen!2sin!4v1765279269898!5m2!1sen!2sin" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }}
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Interactive Classes Location"
                      data-testid="map-embed"
                    />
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
                      data-testid="link-whatsapp-contact"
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
                      data-testid="link-phone-contact"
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
                      data-testid="link-email-contact"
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
        </section>
      </div>
    </main>
  )
}

export default Home
