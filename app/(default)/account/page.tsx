"use client"

import { useEffect, useState } from "react";
import { getUser } from '@/app/api/user'
import { IUser } from "@/app/models/userModel";
import { getSession } from '@/app/actions/auth-acts';

export default function Account() {
    const [profile, setProfile] = useState<IUser | null>(null)
    console.log('------ Account Page ----------')
    useEffect(() => {
        async function getAuthStatus() {
          const session = await getSession()
          console.log('--- Account useEffect ---', session)
          if (session && session.user) {
            const email = session.user.email
            const user = email && await getUser(email)
            setProfile(user || session.user)
          }
        }
        getAuthStatus();
    }, []);

    return (
      <section className="relative">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="pb-5 pt-32 md:pb-5 md:pt-40">
                    <div className="pb-12 md:pb-5">
                        {/* My Account */}
                        <div className="flex items-center gap-x-3">
                            <div className="shrink-0">
                                <img className="shrink-0 size-16 rounded-full" src="/images/avatar-01.jpg" alt="Avatar"/>
                            </div>

                            <div className="grow">
                                <h1 className="text-lg font-medium text-gray-800 dark:text-neutral-200">
                                {profile && (profile.firstName ? `${profile.firstName} ${profile.lastName}` : JSON.parse(JSON.stringify(profile))['name']) }
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-neutral-400">
                                Full stack developer
                                </p>
                            </div>
                            </div>

                            <div className="mt-8">
                            <p className="text-sm text-gray-600 dark:text-neutral-400">
                                I am a senior full stack Web developer with over 14 years of experience in creating web applications by using modern javascript framework such as React, Vue, Angular as well as developing Back-end APIs by Node.js/PHP. My expertise spans across UI building, applications systems, and custom illustrations, helping clients bring their ideas to life.
                            </p>

                            <p className="mt-3 text-sm text-gray-600 dark:text-neutral-400">
                                Currently, I work remotely for Freelancer platform, where I build template UIs and provide comprehensive support to our users. I am passionate about crafting elegant and functional featurs that enhance user experiences.
                            </p>

                            <ul className="mt-5 flex flex-col gap-y-3">
                                {profile && profile.email &&
                                    <li className="flex items-center gap-x-2.5">
                                        <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                                        <a className="text-[13px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-none focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400" href="#">
                                            {profile.email}
                                        </a>
                                    </li>
                                }

                                {/* <li className="flex items-center gap-x-2.5">
                                    <svg className="shrink-0 size-3.5" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.1881 10.1624L22.7504 0H20.7214L13.2868 8.82385L7.34878 0H0.5L9.47944 13.3432L0.5 24H2.5291L10.3802 14.6817L16.6512 24H23.5L14.1881 10.1624ZM11.409 13.4608L3.26021 1.55962H6.37679L20.7224 22.5113H17.6058L11.409 13.4613V13.4608Z" fill="currentColor"/></svg>
                                    <a className="text-[13px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-none focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400" href="#">
                                        @test_lazar
                                    </a>
                                </li>

                                <li className="flex items-center gap-x-2.5">
                                    <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/></svg>
                                    <a className="text-[13px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-none focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400" href="#">
                                        @lazartest
                                    </a>
                                </li> */}
                            </ul>
                            </div>
                        {/* Account */}
                    </div>
                </div>
            </div>
        </section>
    )
}