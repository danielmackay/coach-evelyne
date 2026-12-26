type GalleryImage = {
  src: string
  alt: string
}

const galleryImages: GalleryImage[] = [
  {
    src: "/evelyne-coaching-handstand.jpg",
    alt: "Evelyne supporting a client's hips during a handstand against the gym wall",
  },
  {
    src: "/evelyne-split-squat.jpg",
    alt: "Evelyne doing a split squat with a dumbbell, front foot raised on a weight plate",
  },
  {
    src: "/evelyne-handstand.jpg",
    alt: "Evelyne balancing in a handstand with legs wide apart",
  },
  {
    src: "/evelyne-barbell-squat.jpg",
    alt: "Evelyne doing a heavy barbell back squat",
  },
  {
    src: "/evelyne-coaching-ring-pull-up.jpg",
    alt: "Evelyne supporting a client through a pull-up on gymnastic rings",
  },
]

export function Gallery() {
  return (
    // No top padding: this shares a background with Services above, so both paddings would read as one large gap
    <section id="gallery" className="pb-20 md:pb-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-2">Gallery</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">In the Gym</h2>
          <p className="text-muted-foreground text-lg">Strength, balance and mobility in action.</p>
        </div>

        {/* Six columns with two-column photos, so the fourth can start half a photo in and centre the row of two */}
        <div className="grid sm:grid-cols-6 gap-4 md:gap-8">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary sm:col-span-2 sm:nth-4:col-start-2"
            >
              <img src={image.src} alt={image.alt} loading="lazy" className="object-cover w-full h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
