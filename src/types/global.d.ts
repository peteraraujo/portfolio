// types/global.d.ts
import { PrismaClient } from '@prisma/client';

declare global {
    var prisma: PrismaClient | undefined;
    interface Window {
        grecaptcha?: {
            enterprise: {
                ready: (cb: () => void | Promise<void>) => void
                execute: (siteKey: string, options: { action: string }) => Promise<string>
            }
        }
    }
}
