'use client';

import { useEffect } from "react";
import Image from 'next/image';
import Header from "../header/Header";
import Footer from "../footer/Footer";
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl';

export default function Project({ project, projects }) {
  const router = useRouter()
  const t = useTranslations('projects');
  const ink = 'light:text-lightText darkTheme:text-darkText'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.id]);

  const changeProject = (next = false) => {
    const portfolio = projects.portfolio
    const currentIndex = portfolio.findIndex((item) => item.id === project.id)
    if (currentIndex === -1) return

    const lastIndex = portfolio.length - 1
    const targetIndex = next
      ? (currentIndex === lastIndex ? 0 : currentIndex + 1)
      : (currentIndex === 0 ? lastIndex : currentIndex - 1)

    router.push(`/projects/${portfolio[targetIndex].id}`)
  }

  return (
    <>
      <Header />
      <article className="mx-auto my-16 w-full max-w-3xl px-6 md:my-24">
        <div className={`mb-10 flex gap-6 text-sm ${ink}`}>
          <button type="button" className="underline" onClick={() => changeProject(false)}>
            {t('previousProject')}
          </button>
          <button type="button" className="underline" onClick={() => changeProject(true)}>
            {t('nextProject')}
          </button>
        </div>

        <h1 className={`text-4xl font-semibold md:text-6xl ${ink}`}>
          {project.name}
        </h1>
        <p className={`mt-3 text-sm font-medium ${ink}`}>
          {project.year} — {project.kind}
        </p>
        <p className={`mt-8 text-lg leading-8 ${ink}`}>
          {project.summary}
        </p>
        {project.detail && (
          <p className={`mt-4 text-lg leading-8 ${ink}`}>
            {project.detail}
          </p>
        )}

        <h2 className={`mt-10 text-xl font-semibold ${ink}`}>
          {t('workTitle')}
        </h2>
        <ul className={`mt-4 flex flex-col gap-2 ${ink}`}>
          {project.work.map((item) => (
            <li key={item} className="leading-7">{item}</li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((label) => (
            <li
              key={label}
              className={`rounded-full border border-current px-3 py-1 text-sm ${ink}`}
            >
              {label}
            </li>
          ))}
        </ul>

        {project.website_link && (
          <a
            href={project.website_link}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-block underline ${ink}`}
          >
            {t('visitWebsite')}
          </a>
        )}

        {project.images?.length > 0 && (
          <div className="mt-12 flex flex-col gap-6">
            {project.images.map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={1600}
                height={1000}
                className="h-auto w-full"
              />
            ))}
          </div>
        )}
      </article>
      <Footer />
    </>
  );
}
