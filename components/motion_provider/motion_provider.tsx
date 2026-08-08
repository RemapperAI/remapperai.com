'use client'

// React
import { ReactNode } from 'react'

// Motion
import { LazyMotion, domAnimation } from 'motion/react'

export type PMotionProvider = {
    children: ReactNode
}

export function MotionProvider({ children }: PMotionProvider) {
    return <LazyMotion features={domAnimation}>{children}</LazyMotion>
}
