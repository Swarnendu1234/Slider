import React from 'react'
import { CardSwipe } from "@/components/ui/card-swipe"


const page = () => {
  const images = [
    { src: "/1.png", alt: "Image 1" },
    { src: "/2.png", alt: "Image 2" },
    { src: "/3.png", alt: "Image 3" },
    { src: "/4.png", alt: "Image 4" },
    { src: "/5.png", alt: "Image 5" },
    { src: "/6.png", alt: "Image 6" },
    { src: "/7.png", alt: "Image 7" },
    { src: "/8.png", alt: "Image 8" },
    { src: "/9.png", alt: "Image 9" },
    { src: "/10.png", alt: "Image 10" },
    { src: "/11.png", alt: "Image 11" },
  ]

  return (
    <div className="w-full">
      <CardSwipe images={images} autoplayDelay={2000} slideShadows={false} />
    </div>
  )
}

export default page