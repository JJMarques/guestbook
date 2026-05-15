'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { db } from '@/db';
import { messages } from '@/db/schema';

const createMessageSchema = z.object({
    name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres.'),
    message: z.string().min(5, 'A mensagem deve ter pelo menos 5 caracteres'),
})

export async function createMessage(name: string, message: string) {
    const result = createMessageSchema.safeParse({ name, message });

    if (!result.success) {
        return { 
            errors: {
                name: result.error.issues.find((i) => i.path[0] === "name")?.message,
                message: result.error.issues.find((i) => i.path[0] === "message")?.message,
            }
        };
    }

    await db.insert(messages).values({ name, message });
    revalidatePath('/');
    return { success: true };
}

export async function getMessages() {
    return await db.select().from(messages).orderBy(messages.createdAt);
}