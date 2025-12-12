import { CheckCircle, Target, Brain, Lightbulb, GraduationCap, Users, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const About = () => {
  return (
    <main className="pb-14 md:pb-0">
      <div className="container py-8 sm:py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">About Us</h1>
          <p className="text-muted-foreground">Learn more about Interactive Classes</p>
          <div className="h-1 w-24 bg-cyan-500 mx-auto rounded mt-4" />
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="/INTERACTIVE_CLASSES_NO_BACKGROUND.png" 
                  alt="Interactive Classes Logo"
                  className="w-16 h-16 object-contain"
                />
                <div>
                  <h2 className="text-2xl font-bold">Interactive Classes</h2>
                  <p className="text-muted-foreground">NEP 2020 Aligned Education</p>
                </div>
              </div>

              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg">
                  At INTERACTIVE CLASSES, we believe that true learning happens when students experience concepts, not just memorize them. That's why we focus on a practical, activity-based learning approach that helps students understand subjects deeply and apply knowledge confidently.
                </p>

                <p>
                  Aligned with the vision of NEP 2020, we emphasize:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                    <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Conceptual Clarity</h4>
                      <p className="text-sm">Deep understanding over rote learning</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                    <Target className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Skill-Based Education</h4>
                      <p className="text-sm">Practical skills for real-world success</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                    <Brain className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Critical Thinking</h4>
                      <p className="text-sm">Developing analytical mindset</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                    <Lightbulb className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Real-Life Application</h4>
                      <p className="text-sm">Learning that matters beyond exams</p>
                    </div>
                  </div>
                </div>

                <p>
                  Our teaching methods are designed to make education engaging, interactive, and meaningful. With experienced faculty, a supportive environment, and modern learning tools, we aim to nurture students who are not only academically strong but also ready for the future.
                </p>

                <p className="text-center font-semibold text-foreground italic text-lg border-t pt-6">
                  At INTERACTIVE CLASSES, we don't just teach — We inspire, guide, and build strong foundations for lifelong learning.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center">
                  <Users className="w-6 h-6 text-cyan-500" />
                </div>
                <div className="text-3xl font-bold mb-1">500+</div>
                <p className="text-muted-foreground text-sm">Students Taught</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-500" />
                </div>
                <div className="text-3xl font-bold mb-1">95%</div>
                <p className="text-muted-foreground text-sm">Success Rate</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-purple-500" />
                </div>
                <div className="text-3xl font-bold mb-1">10+</div>
                <p className="text-muted-foreground text-sm">Years Experience</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
