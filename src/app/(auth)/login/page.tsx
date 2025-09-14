"use client";

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { cn } from "@/lib/utils";

// --- Glass Wrapper ---
const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm transition-colors focus-within:border-purple-400/70 focus-within:bg-purple-900/10">
        {children}
    </div>
);

interface AuthFormProps {
    heroImageSrc?: string;
    onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
    onGoogleSignIn?: () => void;
    onGithubSignIn?: () => void;
    onResetPassword?: () => void;
    onCreateAccount?: () => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({
    heroImageSrc,
    onSignIn,
    onGoogleSignIn = () => alert("Google Sign In clicked"),
    onGithubSignIn = () => alert("GitHub Sign In clicked"),
    onResetPassword,
    onCreateAccount,
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="dark h-screen flex flex-col md:flex-row font-sans w-screen bg-gradient-to-br from-zinc-950 via-zinc-950 to-background text-white">
            {/* Left column (hero image) */}
            {heroImageSrc && (
                <section className="hidden md:block h-screen flex-1 relative w-1/2">
                    <div className="absolute inset-4 rounded-3xl bg-cover bg-center overflow-hidden">
                        <Image
                            src={heroImageSrc}
                            alt="Hero"
                            fill
                            className="object-cover rounded-3xl"
                        />
                    </div>
                </section>
            )}

            {/* Right column (form) */}
            <section className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-hidden">
                <Image
                    src={require("@/assets/logo-and-text.svg")}
                    alt="logo"
                    className="mt-[-10rem]"
                />
                <div className='flex items-center justify-center mt-[5rem]'>
                    <div className="w-full max-w-xl scale-95">
                        <div className="flex flex-col gap-6">
                            {/* Heading */}
                            <div className="mb-5">
                                <h1 className="text-4xl md:text-5xl font-semibold leading-tight font-sans">
                                    Welcome back
                                </h1>   
                                <p className="text-zinc-400">Log in to your account to continue</p>
                            </div>

                            <form className="space-y-5" onSubmit={onSignIn}>
                                {/* Email */}
                                <div className="gap-3 flex flex-col">
                                    <label className="text-sm font-medium text-zinc-400">Email</label>
                                    <GlassInputWrapper>
                                        <input
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                            required
                                        />
                                    </GlassInputWrapper>
                                </div>

                                {/* Password */}
                                <div className="gap-3 flex flex-col">
                                    <label className="text-sm font-medium text-zinc-400">Password</label>
                                    <GlassInputWrapper>
                                        <div className="relative">
                                            <input
                                                name="password"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Your password"
                                                className="w-full bg-transparent text-sm p-4 pr-12 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute inset-y-0 right-3 flex items-center"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
                                                ) : (
                                                    <Eye className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
                                                )}
                                            </button>
                                        </div>
                                    </GlassInputWrapper>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="w-full rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r from-primary to-secondary"
                                >
                                    Sign In
                                </button>

                                {/* Forgot password */}
                                <div className="text-right">
                                    <button
                                        type="button"
                                        onClick={onResetPassword}
                                        className="text-sm text-zinc-400 hover:underline"
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                            </form>

                            {/* Divider */}
                            <div className="relative flex items-center justify-center">
                                <span className="w-full border-t border-zinc-700"></span>
                                <span className="px-4 text-sm text-zinc-400 bg-zinc-950 absolute">Or continue with</span>
                            </div>

                            {/* OAuth buttons */}
                            <div className="flex gap-4">
                                <button
                                    onClick={onGoogleSignIn}
                                    className="flex-1 border border-zinc-700 bg-zinc-900/60 text-white rounded-lg py-2 hover:bg-zinc-800"
                                >
                                    Google
                                </button>
                                <button
                                    onClick={onGithubSignIn}
                                    className="flex-1 border border-zinc-700 bg-zinc-900/60 text-white rounded-lg py-2 hover:bg-zinc-800"
                                >
                                    GitHub
                                </button>
                            </div>

                            {/* Footer */}
                            <p className="text-center text-sm text-zinc-400">
                                Don’t have an account?{' '}
                                <a
                                    href="/start"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onCreateAccount?.();
                                    }}
                                    className="text-primary underline"
                                >
                                    Sign up
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// --- DEMO WRAPPER ---

const AuthFormDemo = () => {
    const router = useRouter()

    const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        console.log("Login submitted:", data);
        alert("Login Submitted! Check the console.");
    };

    const handleGoogleSignIn = () => {
        console.log("Google login clicked");
        alert("Google login clicked");
    };

    const handleGithubSignIn = () => {
        console.log("GitHub login clicked");
        alert("GitHub login clicked");
    };

    const handleResetPassword = () => {
        alert("Reset password clicked");
    };

    const handleCreateAccount = () => {
        router.push("/start");
    };

    return (
        <AuthForm
            heroImageSrc={require('@/assets/Image.svg')}
            onSignIn={handleSignIn}
            onGoogleSignIn={handleGoogleSignIn}
            onGithubSignIn={handleGithubSignIn}
            onResetPassword={handleResetPassword}
            onCreateAccount={handleCreateAccount}
        />
    );
};

export default AuthFormDemo;
