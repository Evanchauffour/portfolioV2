import React, { useEffect, useState } from 'react'
import styles from './game.module.scss'
import Card from './card/card'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useTheme } from "next-themes";
import {useTranslations} from 'next-intl';

const SKILLS = [
  { name: 'React', id: 1, linkImg: '/react.svg' },
  { name: 'Next.js', id: 2, linkImg: '/nextjs.svg' },
  { name: 'Node.js', id: 3, linkImg: '/nodejs.svg' },
  { name: 'TypeScript', id: 4, linkImg: '/typescript.svg' },
  { name: 'Prisma', id: 5, linkImg: '/prisma.svg' },
  { name: 'PostgreSQL', id: 6, linkImg: '/postgresql.svg' },
  { name: 'Docker', id: 7, linkImg: '/docker.svg' },
  { name: 'NestJS', id: 8, linkImg: '/nestjs.svg' },
];

function makeDeck() {
  return [...SKILLS, ...SKILLS]
    .map((skill) => ({ ...skill, status: '' }))
    .sort(() => Math.random() - 0.5);
}

export default function Game() {

  const [selectedSkills, setSelectedSkills] = useState([]);
  const [loadGame, setLoadGame] = useState(false);
  const [startGame, setStartGame] = useState(false);
  const [endGame, setEndGame] = useState(false);
  const [timer, setTimer] = useState(0);
  const [intervalId, setIntervalId] = useState(null);
  const [timerToStartGame, setTimerToStartGame] = useState(3);
  const [isSkillHovered, setIsSkillHovered] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setIsClient(true)
  }, [])

  const t = useTranslations('home.widget.game');
  const ink = 'light:text-lightText darkTheme:text-darkText';
  const playButton = [
    'cursor-pointer rounded-full border px-8 py-3 text-base font-medium sm:text-lg',
    'transition-colors duration-300',
    ink,
    'theme1:border-darkPrimary theme1:hover:bg-darkPrimary theme1:hover:text-[#062319]',
    'theme2:border-theme2-accent theme2:hover:bg-theme2-accent theme2:hover:text-white',
    'theme3:border-theme3-primary theme3:hover:bg-theme3-primary theme3:hover:text-white',
  ].join(' ');

  const [skills, setSkills] = useState(() => makeDeck());
  
  const handleReturn = (selectedSkillId) => {
    if(skills[selectedSkillId].status === 'active' || skills[selectedSkillId].status === 'matched') {
        return;
    } else {
        skills[selectedSkillId].status = 'active';
        setSkills([...skills]);
        setSelectedSkills([...selectedSkills, skills[selectedSkillId]]);
    }
  };
  useEffect(() => {
    if(selectedSkills.length === 2) {
        if(selectedSkills[0].name === selectedSkills[1].name) {
            skills.forEach(skill => {
                if(skill.name === selectedSkills[0].name) {
                    skill.status = 'matched';
                }
            });
            setSelectedSkills([]);
        } else {
            setTimeout(() => {
                skills.forEach(skill => {
                    if(skill.status === 'active') {
                        skill.status = '';
                    }
                });
                setSelectedSkills([]);
            }, 500)
        }
    }
    const allMatched = skills.every(skill => skill.status === 'matched');
    if (allMatched) {
        clearInterval(intervalId)
        setTimeout(() => {
            setEndGame(true);
        }, 500)
    }

  }, [intervalId, selectedSkills, skills, timer]);

  const handleStart = () => {
    setLoadGame(true);
    const intervalId = setInterval(() => {
        setTimerToStartGame((timer) => timer - 1);
      }, 1000);
    
      return () => clearInterval(intervalId);
};

useEffect(() => {
    if (timerToStartGame === 0) {
      setStartGame(true);
      const gameIntervalId = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);
      setIntervalId(gameIntervalId);
    }
  }, [timerToStartGame]);



  const handleRestart = () => {
    setEndGame(false);
    setStartGame(true);
    setTimer(0);
    const intervalId = setInterval(() => {
        setTimer(timer => timer + 1);
    }, 1000);
    setIntervalId(intervalId);
    setSkills(makeDeck());
  };
  

  return (
    <div className={`relative flex size-full flex-col overflow-hidden rounded-lg min-h-[400px]`}>
        {!loadGame && !endGame && (
            <div className={`flex w-full flex-1 flex-col items-center justify-center px-6 text-center sm:px-10 ${ink}`}>
                <h3 className='text-5xl leading-tight sm:text-6xl lg:text-7xl'>{isClient ? t('title') : ''}</h3>
                <p className='mx-4 mt-5 text-xs opacity-50 sm:mx-10 sm:text-base'>{t('content')}</p>
                <button className={`mt-8 ${playButton}`} onClick={handleStart}>{t('start')}</button>
            </div>
        )} 
        {loadGame && !startGame && (
            <div className='absolute z-10 flex size-full flex-col items-center justify-center gap-8' style={{background: `${theme === 'dark' ? 'rgba(1,4,3,0.6)' : 'rgba(255,255,255,0.6)'}`}}>
                <h3 className={`text-xl ${ink}`}>{t('ready')}</h3>
                <p className={`text-6xl font-medium tabular-nums sm:text-7xl ${ink}`}>{timerToStartGame}</p>
            </div>
        )}
        {loadGame && !endGame && (
            <>
            <motion.div 
                className={`${styles.grid} flex w-full flex-1 p-4`} 
                style={{ gridTemplateColumns: `repeat(4, 1fr)`, gridTemplateRows: `repeat(4, 1fr)` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {skills.map((skill, index) => (
                    <Card key={index} id={index} skill={skill} handleClick={handleReturn}/>
                ))}
            </motion.div>
            <motion.div className='flex items-center justify-center p-2 light:text-lightText darkTheme:text-darkText'>
                {timer}s
            </motion.div>
            </>
        )}
        {endGame && (
            <div className='flex w-full flex-1 flex-col items-center justify-center gap-5'>
                <div className='flex flex-1 flex-col items-center justify-center'>
                    <h3 className='mb-5 text-center text-5xl theme1:text-darkPrimary theme2:text-theme2-accent theme3:text-theme3-primary sm:text-6xl'>{t('congratulationsTitle')}</h3>
                    <p className={`mx-6 mb-6 text-center text-xs opacity-70 sm:text-base ${ink}`}>{t('congratulationsContent', {timer: timer})}</p>
                    <ul className='mx-4 flex flex-row flex-wrap justify-center gap-2 self-end'>
                    {SKILLS.map((skill, index) => (
                        <li className='relative size-10 sm:size-16 rounded-lg bg-white' key={index} onMouseEnter={() => setIsSkillHovered(index)} onMouseLeave={() => setIsSkillHovered(null)}>
                            <div className={`${isSkillHovered === index ? 'flex' : 'hidden'} absolute left-1/2 -translate-x-1/2 -translate-y-full flex-col items-center`}>
                                <span className='z-10 text-nowrap rounded-lg theme1:bg-darkPrimary theme2:bg-theme2-accent theme3:bg-theme3-primary p-2 
                                text-darkText'>{skill.name}</span>
                                <div className='size-4 -translate-y-1/2 rotate-45 theme1:bg-darkPrimary theme2:bg-theme2-accent theme3:bg-theme3-primary'></div>
                            </div>
                            <Image src={skill.linkImg} layout='fill' alt='Logo' className='p-2'/>
                        </li>
                    ))}
                    </ul>
                </div>
                <button className={`mb-4 ${playButton}`} onClick={handleRestart}>{t('restart')}</button>
            </div>
        )}
    </div>
  )
}
