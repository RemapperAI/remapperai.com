'use client'

// Motion
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'

export function ScrollSceneView() {
    const reduceMotion = useReducedMotion()
    const { scrollYProgress } = useScroll()

    const linesX = useTransform(scrollYProgress, [0, 1], ['0vw', '69vw'])

    if (reduceMotion) {
        return (
            <div aria-hidden='true' className='pointer-events-none fixed inset-0 z-0 overflow-hidden'>
                <div className='absolute left-[-4%] top-[18%] w-[58%] max-w-3xl opacity-40'>
                    <SpeedLinesSvg />
                </div>
            </div>
        )
    }

    return (
        <div aria-hidden='true' className='pointer-events-none fixed inset-0 z-0 overflow-hidden'>
            <m.div className='absolute left-[-4%] top-[16%] w-[60%] max-w-3xl sm:top-[18%] sm:w-[56%]' style={{ x: linesX }}>
                <div className='speed-lines-idle opacity-45 sm:opacity-55'>
                    <SpeedLinesSvg />
                </div>
            </m.div>
        </div>
    )
}

function SpeedLinesSvg() {
    return (
        <svg className='h-auto w-full text-accent' viewBox='0 0 1200 400' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <path d='M40 90 H820' stroke='currentColor' strokeWidth='8' strokeLinecap='round' opacity='0.45' />

            <path d='M90 150 H940' stroke='currentColor' strokeWidth='5' strokeLinecap='round' opacity='0.32' />

            <path d='M30 210 H780' stroke='currentColor' strokeWidth='4' strokeLinecap='round' opacity='0.22' />

            <path d='M130 270 H1000' stroke='currentColor' strokeWidth='6' strokeLinecap='round' opacity='0.28' />

            <path d='M70 330 H860' stroke='currentColor' strokeWidth='3' strokeLinecap='round' opacity='0.18' />
        </svg>
    )
}
