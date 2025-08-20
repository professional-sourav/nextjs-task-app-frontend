"use client";

import Link from "next/link";
import React, { useState } from 'react';
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import AppleSignInButton from "@/components/auth/AppleSignInButton";

export default function LoginFormComponent() {

    const [email, setEmail] = useState('name@company.com');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    return (
        <>
            {/* Logo and Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                    <h1 className="text-white text-2xl font-semibold">Flowbite</h1>
                </div>

                <h2 className="text-white text-3xl font-bold mb-2">Welcome back</h2>
                <p className="text-slate-400">
                    Don\&#39;t have an account?
                    <Link href="/register" className="text-blue-400 hover:text-blue-300 ml-1">Sign up</Link>
                </p>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
                <GoogleSignInButton />
                <AppleSignInButton />
            </div>

            {/* Divider */}
            <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 text-slate-400 bg-slate-800">or</span>
                </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email
                    </label>
                    <div className="relative">
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 placeholder-slate-400"
                            placeholder="name@company.com"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                            <div className="w-8 h-6 bg-red-500 rounded-sm flex items-center justify-center">
                                <span className="text-white text-xs font-bold">•••</span>
                            </div>
                            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 placeholder-slate-400"
                            placeholder="••••••••"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                            <div className="w-8 h-6 bg-red-500 rounded-sm flex items-center justify-center">
                                <span className="text-white text-xs font-bold">•••</span>
                            </div>
                            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
                        />
                        <label htmlFor="remember" className="ml-2 text-sm text-slate-300">
                            Remember me
                        </label>
                    </div>
                    <a href="#" className="text-sm text-blue-400 hover:text-blue-300">
                        Forgot password?
                    </a>
                </div>

                <button
                    onClick={() => console.log('Sign in clicked')}
                    className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-3 text-center transition-colors"
                >
                    Sign in to your account
                </button>
            </div>
        </>
    );
}