import { ImageGallery } from '@/components/ImageGallery'

const galleryImages = [
  { url: "/img_1.jpeg", caption: "Classroom Session", date: "Interactive Learning" },
  { url: "/img_2.jpeg", caption: "Student Activities", date: "Practical Education" },
  { url: "/img_3.jpeg", caption: "Teaching Moments", date: "Expert Faculty" },
  { url: "/img_4.jpeg", caption: "Study Environment", date: "Modern Facilities" },
  { url: "/img_5.jpeg", caption: "Student Engagement", date: "Active Participation" },
  { url: "/img_6.jpeg", caption: "Learning Together", date: "Collaborative Learning" },
  { url: "/img_7.jpeg", caption: "Success Stories", date: "Achievement" },
]

const Gallery = () => {
  return (
    <main className="pb-14 md:pb-0">
      <div className="container py-8 sm:py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Our Gallery</h1>
          <p className="text-muted-foreground">Glimpses of life at Interactive Classes</p>
          <div className="h-1 w-24 bg-cyan-500 mx-auto rounded mt-4" />
        </div>

        <ImageGallery images={galleryImages} columns={3} />
      </div>
    </main>
  )
}

export default Gallery
