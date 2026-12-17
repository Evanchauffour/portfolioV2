'use client'

import { useEffect, useMemo } from "react";
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import pp from '../../../../public/pp.JPG';
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import Title from '../../../components/title/Title';

export default function About() {
  const themeColor = useMemo(() => [
    {
      color: 'from-darkPrimary to-lightAccent',
      theme: 'theme1'
    },
    {
      color: 'from-red-500 to-lightAccent',
      theme: 'theme2'
    },
    {
      color: 'from-theme3-primary to-theme3-accent',
      theme: 'theme3'
    }
  ], []);

  useEffect(() => {
    const applyTheme = () => {
      if (typeof localStorage !== 'undefined') {
        const selectedTheme = localStorage.getItem('themeColor') || 0;
        const theme = themeColor[selectedTheme].theme;
        document.documentElement.classList.remove('theme1', 'theme2', 'theme3');
        document.documentElement.classList.add(theme);
      }
    };

    applyTheme();
  }, [themeColor]);

  const t = useTranslations('about');
  const studies = t.raw('studies');
  const ink = 'light:text-lightText darkTheme:text-lightBackground';

  return (
    <>
      <Header color='secondary'/>
        <div style={{minHeight: 'calc(100vh)'}}>
        <motion.div className='mt-12 flex w-full flex-row items-center justify-center overflow-hidden md:mt-28'>
          <Title title={t('title')} color='secondary'/>
        </motion.div>
        <div className='mx-auto my-16 grid w-full max-w-5xl items-center gap-10 px-6 md:my-24 lg:grid-cols-[minmax(260px,380px)_1fr] lg:gap-16'>
          <motion.div
            className='mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none'
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className='relative aspect-[4/5] w-full overflow-hidden'>
              <Image
                src={pp}
                alt='Ma photo'
                fill
                className='object-cover'
                sizes='(min-width: 1024px) 380px, 80vw'
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <h2 className={`mb-5 text-2xl font-semibold ${ink}`}>Hey ! <br/>{t('me')}<br/>{t('jobAndAge')}</h2>
            <p className={`font-sora font-normal leading-7 ${ink}`}>{t('content')}</p>
            <p className={`mt-4 font-sora font-normal leading-7 ${ink}`}>{t('freelance')}</p>
          </motion.div>
        </div>
        <section className='mx-auto mb-28 w-full max-w-5xl px-6'>
          <ol className='relative'>
            <div
              aria-hidden='true'
              className='absolute bottom-8 left-[5px] top-4 w-px bg-lightText opacity-25 darkTheme:bg-lightBackground md:left-1/2 md:-translate-x-1/2'
            />
            {studies.map((study, index) => {
              const onLeft = index % 2 === 0

              return (
                <motion.li
                  key={study.years}
                  className={`relative pb-16 pl-12 last:pb-4 md:w-1/2 md:pb-24 md:pl-0 ${
                    onLeft ? 'md:pr-16 md:text-right' : 'md:ml-auto md:pl-16'
                  }`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                >
                  <span
                    aria-hidden='true'
                    className={`absolute top-3 size-3 rounded-full bg-lightText ring-4 ring-lightBackground left-0 darkTheme:bg-lightBackground darkTheme:ring-darkBackground ${
                      onLeft ? 'md:left-auto md:right-0 md:translate-x-1/2' : 'md:-translate-x-1/2'
                    }`}
                  />
                  <p className={`text-4xl font-bold leading-none md:text-5xl ${ink}`}>
                    {study.years}
                  </p>
                  <h3 className='mt-4 text-2xl font-semibold light:text-lightText darkTheme:text-lightBackground'>
                    {study.title}
                  </h3>
                  {study.detail && (
                    <p className='mt-1 font-medium light:text-lightText darkTheme:text-lightBackground'>
                      {study.detail}
                    </p>
                  )}
                  <p className='mt-1 font-normal leading-6 light:text-lightText darkTheme:text-lightBackground'>
                    {study.school}
                  </p>
                  {study.milestone && (
                    <div className='mt-5'>
                      <p className={`text-lg font-semibold ${ink}`}>{t('freelanceLabel')}</p>
                      <p className='mt-1 font-medium light:text-lightText darkTheme:text-lightBackground'>
                        {t('freelanceNote')}
                      </p>
                    </div>
                  )}
                </motion.li>
              )
            })}
          </ol>
        </section>
        </div>
      <Footer />
    </>
  );
}
