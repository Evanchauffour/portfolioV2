import Image from 'next/image'
import React from 'react'

export default function Icon({src, width, height, alt}) {
  return (
    <Image src={src} width={width} height={height} alt={alt} className='darkTheme:invert'/>
  )
}