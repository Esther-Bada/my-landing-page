import FadeIn from '@/components/ui/FadeIn'
import GalleryGrid from '@/components/sections/GalleryGrid'

const items = [
  { id: 1, src: '/images/outfit1.jpg', label: 'Adire Edit',     sub: 'Indigo Collection', tall: true  },
  { id: 2, src: '/images/outfit2.jpg', label: 'Ankara Ready',   sub: 'Bold Prints',       tall: false },
  { id: 3, src: '/images/outfit3.jpg', label: 'Asooke Luxe',    sub: 'Occasionwear',      tall: false },
  { id: 4, src: '/images/outfit4.jpg', label: 'Ankara Co-ord',  sub: 'Everyday Wear',     tall: true  },
  { id: 5, src: '/images/outfit5.jpg', label: 'Adire Jacket',   sub: 'Statement Piece',   tall: false },
  { id: 6, src: '/images/outfit6.jpg', label: 'Asooke Evening', sub: 'Ceremony Look',     tall: false },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-ivory">
      <div className="section-container">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="eyebrow mb-4">Lookbook</p>
              <h2 className="heading-lg">
                Style in Every
                <br />
                <span className="text-ankara">Print & Weave</span>
              </h2>
            </div>
            <a href="#contact" className="btn-outline-dark self-start md:self-auto">
              Shop the Look
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <GalleryGrid items={items} />
        </FadeIn>
      </div>
    </section>
  )
}
