'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const ink = 'light:text-lightText darkTheme:text-darkText'

export default function ProjectsListItems({ project, index }) {
  const number = String(index + 1).padStart(2, '0')
  const image = project.images?.[0]

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="border-b light:border-lightText/15 darkTheme:border-darkText/20"
    >
      <Link
        href={`/projects/${project.id}`}
        className={`group relative -mx-3 my-2 flex flex-col gap-5 rounded-2xl px-3 py-6 transition-colors duration-300 md:flex-row md:items-center md:gap-10 md:py-8 ${ink}`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-darkPrimary/15 to-darkAccent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 theme2:from-theme2-primary/15 theme2:to-theme2-accent/10 theme3:from-theme3-primary/18 theme3:to-theme3-accent/12"
        />
        {image && (
          <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl md:order-last md:aspect-auto md:h-28 md:w-44 md:shrink-0">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 768px) 176px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="relative z-10 flex min-w-0 flex-1 gap-4 md:gap-8">
          <span className="pt-2 text-xs font-medium tabular-nums opacity-45">{number}</span>
          <div className="min-w-0">
            <h2 className="relative w-fit max-w-full text-3xl font-medium tracking-tight md:text-5xl">
              {project.name}
              <span aria-hidden className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 text-3xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-70 md:block">→</span>
            </h2>
            <p className="mt-3 text-sm font-medium">
              {project.year} — {project.kind}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-6 opacity-75 md:text-base md:leading-7">
              {project.summary}
            </p>
            <p className="mt-4 text-xs font-medium opacity-50">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>
      </Link>
    </motion.li>
  )
}
