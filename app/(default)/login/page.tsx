'use client'

import {
    AtSymbolIcon,
    KeyIcon,
    ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import Link from "next/link";
import { useActionState } from 'react';
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/app/actions/auth-acts';
import ButtonGoogleLogin from '@/components/button-google-login'
// import { useSession } from "next-auth/react";

function LoginForm() {
    const searchParams = useSearchParams();
    console.log('------ loginForm ----------')
    const callbackUrl = searchParams.get('callbackUrl') || '/account';
    const [errorMessage, action, isPending] = useActionState(
        authenticate,
        undefined,
    );

    return (
        <section className="relative">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="pb-5 pt-32 md:pb-5 md:pt-40">
                <div className="pb-12 md:pb-5">
                    <div className="flex items-center justify-center">
                        <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-42">
                            {/* Form */}
                            <form action={action} className="space-y-3">
                                <div className="flex-1 rounded-lg bg-white px-6 pb-4 pt-8">
                                    <h1 className={`mb-3 text-2xl`}>
                                        Please log in to continue.
                                    </h1>
                                    <div className="w-full">
                                        <div>
                                            <label
                                            className="mb-3 mt-5 block text-xs font-medium text-gray-900"
                                            htmlFor="email"
                                            >
                                            Email
                                            </label>
                                            <div className="relative">
                                            <input
                                                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                                                id="email"
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email address"
                                                required
                                            />
                                            <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <label
                                            className="mb-3 mt-5 block text-xs font-medium text-gray-900"
                                            htmlFor="password"
                                            >
                                            Password
                                            </label>
                                            <div className="relative">
                                            <input
                                                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                                                id="password"
                                                type="password"
                                                name="password"
                                                placeholder="Enter password"
                                                required
                                                minLength={6}
                                            />
                                            <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
                                            </div>
                                        </div>
                                    </div>
                                    <input type="hidden" name="redirectTo" value={callbackUrl} />
                                    <div className="mt-6">
                                        <button disabled={isPending} className="btn w-full bg-gradient-to-t from-blue-400 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow hover:bg-[length:100%_150%]">
                                            { isPending ? 'Waiting...' : 'Sign In' }
                                        </button>
                                    </div>
                                    <div
                                    className="flex h-8 items-center space-x-1 justify-center"
                                    aria-live="polite"
                                    aria-atomic="true"
                                    >
                                        {errorMessage && (
                                            <>
                                            <ExclamationCircleIcon className="h-6 w-6 text-red-500" />
                                            <p className="text-md text-red-500">{errorMessage}</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </form>
                            {/* End Form */}
                            <div className="px-6 sm:px-0 max-w-sm text-center">
                                <ButtonGoogleLogin />
                            </div>
                            {/* Bottom link */}
                            <div className="text-center">
                                <Link className="text-sm text-gray-700 underline hover:no-underline" href="/register">
                                    Register
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}

export default function Login() {
    return (
        <Suspense>
            <LoginForm />
        </Suspense>
    )
}