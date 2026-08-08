// Zod
import { z } from 'zod'

export const waitlistSchema = z.object({
    email: z.string().trim().pipe(z.email()),
    // Honeypot — bots fill this; humans leave it empty
    website: z.string().optional(),
})

export type TWaitlistInput = z.infer<typeof waitlistSchema>
