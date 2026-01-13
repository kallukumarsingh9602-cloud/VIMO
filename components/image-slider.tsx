"use client"

import { useState, useEffect } from "react"

const sliderImages = [
  { src: "/hollywood-sign-sunset-scenic-beautiful.jpg", alt: "Hollywood Sign" },
  { src: "/movie-cinema-red-carpet-premiere-glamorous.jpg", alt: "Movie Premiere" },
  { src: "/universal-studios-globe-iconic.jpg", alt: "Universal Studios Globe" },
  { src: "/film-production-camera-professional-equipment.jpg", alt: "Film Production" },
  { src: "/movie-theater-interior-golden-lights-luxurious.jpg", alt: "Movie Theater" },
  { src: "/bollywood-dance-colorful-celebration.jpg", alt: "Bollywood Dance" },
  { src: "/golden-oscar-awards-statue-elegant.jpg", alt: "Oscar Awards" },
  { src: "/dubai-skyline-burj-khalifa-night-lights.jpg", alt: "Dubai Skyline" },
  { src: "/paris-eiffel-tower-sunset-romantic.jpg", alt: "Eiffel Tower" },
  { src: "/movie-director-chair-clapperboard-professional.jpg", alt: "Director Chair" },
  { src: "/new-york-times-square-lights-colorful.jpg", alt: "Times Square" },
  { src: "/film-reel-vintage-cinema-classic.jpg", alt: "Film Reel" },
  { src: "/movie-studio-backlot-professional-set.jpg", alt: "Movie Studio" },
  { src: "/singapore-marina-bay-skyline-beautiful.jpg", alt: "Singapore Skyline" },
  { src: "/film-crew-shooting-scene-professional.jpg", alt: "Film Crew Shooting" },
  { src: "/placeholder.svg?height=300&width=600", alt: "London Landmarks" },
  { src: "/placeholder.svg?height=300&width=600", alt: "Cannes Film Festival" },
  { src: "/placeholder.svg?height=300&width=600", alt: "Tokyo Shibuya" },
  { src: "/placeholder.svg?height=300&width=600", alt: "Movie Premiere Spotlight" },
  { src: "/placeholder.svg?height=300&width=600", alt: "Maldives Paradise" },
]

export function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="mx-4 mt-4 rounded-xl overflow-hidden shadow-lg relative">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {sliderImages.map((img, i) => (
          <div key={i} className="min-w-full">
            <img src={img.src || "/placeholder.svg"} alt={img.alt} className="w-full h-44 lg:h-72 object-cover" />
          </div>
        ))}
      </div>
      {/* Slide Indicators */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5">
        {sliderImages.slice(0, 10).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === currentSlide % 10 ? "bg-yellow-400 w-4" : "bg-white/60"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
