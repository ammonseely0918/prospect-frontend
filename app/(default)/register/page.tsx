'use client'

import Link from "next/link";
import { signup } from '@/app/actions/auth-acts';
import { useActionState } from 'react';
import {
    ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
  
export default function SignUp() {
    const [state, action, pending] = useActionState(signup, undefined)

    return (
        <section className="relative">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="pb-5 pt-32 md:pb-5 md:pt-40">
                    <div className="pb-12 md:pb-5">
                        <div className="flex items-center justify-center">
                            <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-42 rounded-lg bg-white px-6 pb-4 pt-8">
                                <div className="mb-10">
                                <h1 className="text-4xl font-bold">Create your account</h1>
                                </div>
                        
                                {/* Form */}
                                <form action={action}>
                                    <div className="space-y-4">
                                        <div>
                                            <label
                                                className="mb-1 block text-sm font-medium text-gray-700"
                                                htmlFor="first-name"
                                            >
                                                First name
                                            </label>
                                            <input
                                                id="first-name"
                                                name="first-name"
                                                className="form-input w-full py-2"
                                                type="text"
                                                placeholder="Enter your first name"
                                                required
                                                defaultValue={(state?.payload?.get("first-name") || "") as string}
                                            />
                                            {state?.errors?.firstName && <p className="text-red-500">{state.errors.firstName}</p>}
                                        </div>
                                        <div>
                                            <label
                                                className="mb-1 block text-sm font-medium text-gray-700"
                                                htmlFor="last-name"
                                            >
                                                Last name
                                            </label>
                                            <input
                                                id="last-name"
                                                name="last-name"
                                                className="form-input w-full py-2"
                                                type="text"
                                                placeholder="Enter your last name"
                                                required
                                                defaultValue={(state?.payload?.get("last-name") || "") as string}
                                            />
                                            {state?.errors?.lastName && <p className="text-red-500">{state.errors.lastName}</p>}
                                        </div>
                                        <div>
                                            <label
                                                className="mb-1 block text-sm font-medium text-gray-700"
                                                htmlFor="email"
                                            >
                                                Email
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                className="form-input w-full py-2"
                                                type="email"
                                                placeholder="Enter your email address"
                                                required
                                                defaultValue={(state?.payload?.get("email") || "") as string}
                                            />
                                            {state?.errors?.email && <p className="text-red-500">{state.errors.email}</p>}
                                        </div>
                                        <div>
                                            <label
                                                className="mb-1 block text-sm font-medium text-gray-700"
                                                htmlFor="phone"
                                            >
                                                Phone
                                            </label>
                                            <input
                                                id="phone"
                                                name="phone"
                                                className="form-input w-full py-2"
                                                type="tel"
                                                placeholder="(750) 932-8907"
                                                required
                                                defaultValue={(state?.payload?.get("phone") || "") as string}
                                            />
                                            {state?.errors?.phone && <p className="text-red-500">{state.errors.phone}</p>}
                                        </div>
                                        <div>
                                            <label
                                                className="mb-1 block text-sm font-medium text-gray-700"
                                                htmlFor="password"
                                            >
                                                Password
                                            </label>
                                            <input
                                                id="password"
                                                name="password"
                                                className="form-input w-full py-2"
                                                type="password"
                                                autoComplete="on"
                                                placeholder="••••••••"
                                                required
                                                defaultValue={(state?.payload?.get("password") || "") as string}
                                            />
                                            {state?.errors?.password && (
                                                <div className="text-red-500">
                                                    <p>Password must:</p>
                                                    <ul>
                                                        {state.errors.password.map((error) => (
                                                        <li key={error}>- {error}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mt-6 space-y-3">
                                        <button disabled={pending} className="btn w-full bg-gradient-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow hover:bg-[length:100%_150%]">
                                         { pending ? 'Waiting...' : 'Register' }
                                        </button>
                                    </div>
                                    {state?.message &&
                                        <div
                                        className="flex h-8 items-center space-x-1 justify-center"
                                        aria-live="polite"
                                        aria-atomic="true"
                                        >
                                            <ExclamationCircleIcon className="h-6 w-6 text-red-500"/>
                                            <p className="text-md text-red-500">{state.message}</p>
                                        </div>
                                    }
                                </form>
                        
                                {/* Bottom link */}
                                <div className="mt-6 text-center">
                                    <p className="text-sm text-gray-500">
                                        By signing up, you agree to the{" "}
                                        <a
                                        className="whitespace-nowrap font-medium text-gray-700 underline hover:no-underline"
                                        href="#0"
                                        >
                                        Terms of Service
                                        </a>{" "}
                                        and{" "}
                                        <a
                                        className="whitespace-nowrap font-medium text-gray-700 underline hover:no-underline"
                                        href="#0"
                                        >
                                        Privacy Policy
                                        </a>
                                        .
                                    </p>
                                </div>
                                <div className="my-3 text-center">
                                    <Link className="text-sm text-gray-700 underline hover:no-underline" href="/login">
                                        Already have an account?
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
  