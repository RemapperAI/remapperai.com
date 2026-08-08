'use client'

// React
import { ReactNode } from 'react'

// Motion
import { m, useReducedMotion } from 'motion/react'

export type PRevealView = {
    children: ReactNode
    className?: string
    delay?: number
}

export function RevealView({ children, className, delay = 0 }: PRevealView) {
    const reduceMotion = useReducedMotion()

    // Start visible — animate only the rise so LazyMotion load never hides content
    if (reduceMotion) {
        return <div className={className}>{children}</div>
    }

    return (
        <m.div className={className} initial={{ opacity: 1, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-48px' }} transition={{ duration: 0.45, ease: 'easeOut', delay }}>
            {children}
        </m.div>
    )
}
