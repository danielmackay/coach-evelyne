import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type Testimonial = {
  name: string
  paragraphs: string[]
}

const testimonials: Testimonial[] = [
  {
    name: "Hailey",
    paragraphs: [
      "I initially came to Evelyne looking for guidance after experiencing recurring neck and shoulder pain whenever I exercised. I wanted to understand what was causing it and learn how to train safely. What I received was so much more. Working with Evelyne has given me a much better understanding of my body, particularly around mobility, posture, breathing and movement. Her knowledge and experience come not only from a lifetime of movement, but also from a deep understanding of people and how to support them as individuals.",
      "What makes Evelyne so great to work with is her ability to combine that knowledge with genuine compassion, patience and encouragement. She has a real passion for helping people, a big heart and a wonderfully down-to-earth approach. I’ve noticed a huge improvement in my strength and confidence, and I genuinely look forward to our sessions. Thank you so much Evelyne!",
    ],
  },
  {
    name: "Jane",
    paragraphs: [
      "Evelyne is amazing! I thought I knew a lot about fitness and strength but I have learned so much with her over the last year of weekly training. I have never been especially flexible and now I can do the splits! Meeting Ev at the gym is sunshine in my week and I can’t recommend booking her in highly enough. Love you Ev!",
    ],
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Client Success Stories</h2>
          <p className="text-muted-foreground text-lg">What my clients say about training with me.</p>
        </div>

        {/* items-start: the quotes differ a lot in length, and stretched cards leave the short one mostly empty */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardContent>
                <figure>
                  <Quote className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                  <blockquote className="space-y-4 text-muted-foreground leading-relaxed">
                    {testimonial.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-6 font-semibold">{testimonial.name}</figcaption>
                </figure>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
