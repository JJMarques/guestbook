'use client';

import { useState } from 'react';
import { createMessage } from '@/actions/messages';

export default function GuestbookForm() {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<{ name?: string; message?: string }>({ name: undefined, message: undefined });
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        const result = await createMessage(name, message);
        
        if (result?.errors) {
            setErrors(result.errors);
            setLoading(false);
            return;
        }

        setName('');
        setMessage('');
        setLoading(false);
    }

    return (
        <div className='p-6 bg-surface rounded-lg border border-border'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <div>
                    <input
                        type="text"
                        placeholder="O teu nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md outline-none focus:border-accent text-text-primary placeholder:text-text-secondary"
                    />
                    {errors.name && (
                        <p className="text-xs text-red-500">{errors.name}</p>
                    )}
                </div>
                <div className="flex flex-col gap-1">
                <input
                    type="text"
                    placeholder="A tua mensagem"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md outline-none focus:border-accent text-text-primary placeholder:text-text-secondary"
                />
                {errors.message && (
                    <p className="text-xs text-red-500">{errors.message}</p>
                )}
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2 px-4 bg-accent text-white text-sm font-medium rounded-md disabled:opacity-50 cursor-pointer"
                    >
                    {loading ? 'A enviar...' : 'Enviar mensagem'}
                </button>
            </form>
        </div>
    );
}