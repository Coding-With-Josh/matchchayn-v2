"use client";

import React, { useState } from 'react';
import { Eye, EyeOff, CalendarIcon, ChevronLeft, ChevronRight, X, Upload } from 'lucide-react';
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import Image from 'next/image';
import { useRouter } from "next/navigation"
import { Button } from '@/components/ui/button';

// --- HELPER COMPONENTS (ICONS) ---
const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373-12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
    </svg>
);

const GitHubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.867 8.184 6.839 9.525.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.254-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.396.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.579.688.481A10.025 10.025 0 0 0 22 12.021C22 6.484 17.523 2 12 2z" />
    </svg>
);

// --- TYPE DEFINITIONS ---
export interface Testimonial {
    avatarSrc: string;
    name: string;
    handle: string;
    text: string;
}

interface AuthFormProps {
    title?: React.ReactNode;
    description?: React.ReactNode;
    heroImageSrc?: string;
    testimonials?: Testimonial[];
    onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
    onGoogleSignIn?: () => void;
    onGithubSignIn?: () => void;
    onResetPassword?: () => void;
    onCreateAccount?: () => void;
}

// --- Glass Wrapper ---
const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm transition-colors focus-within:border-purple-400/70 focus-within:bg-purple-900/10">
        {children}
    </div>
);

const TestimonialCard = ({ testimonial, delay }: { testimonial: Testimonial, delay: string }) => (
    <div className={`animate-testimonial ${delay} flex items-start gap-3 rounded-3xl bg-zinc-800/40 backdrop-blur-xl border border-white/10 py-5 px-10 min-w-64`}>
        <img src={testimonial.avatarSrc} className="h-10 w-10 object-cover rounded-2xl" alt="avatar" />
        <div className="text-sm leading-snug">
            <p className="flex items-center gap-1 font-medium text-white">{testimonial.name}</p>
            <p className="text-zinc-400">{testimonial.handle}</p>
            <p className="mt-1 text-zinc-200">{testimonial.text}</p>
        </div>
    </div>
);

// Country data with flags
const countries = [
    { name: "United States", flag: "🇺🇸" },
    { name: "United Kingdom", flag: "🇬🇧" },
    { name: "Canada", flag: "🇨🇦" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "Germany", flag: "🇩🇪" },
    { name: "France", flag: "🇫🇷" },
    { name: "Japan", flag: "🇯🇵" },
    { name: "India", flag: "🇮🇳" },
    { name: "Brazil", flag: "🇧🇷" },
    { name: "Nigeria", flag: "🇳🇬" },
];

const genders = ["Male", "Female", "Non-binary", "Other", "Prefer not to say"];
const relationshipStatuses = ["Single", "In a relationship", "Engaged", "Married", "It's complicated", "Divorced", "Widowed"];
const interests = [
    "Sports", "Gaming", "Reading", "Travel", "Music", "Cooking",
    "Photography", "Art", "Dancing", "Movies", "Technology", "Fitness",
    "Yoga", "Hiking", "Shopping", "Food", "Blogging", "Volunteering"
];

// --- MAIN COMPONENT ---
export const AuthForm: React.FC<AuthFormProps> = ({
    //   title = <span className="font-semibold text-white tracking-tighter">Create your account <span className='text-primary'></span></span>,
    //   description = "Get started on Matchchayn to connect with onchain lovers worldwide!",
    heroImageSrc,
    testimonials = [],
    onSignIn,
    onGoogleSignIn = () => alert("Google Sign In clicked"),
    onGithubSignIn = () => alert("GitHub Sign In clicked"),
    onResetPassword,
    onCreateAccount,
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const [date, setDate] = useState<Date>();
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        email: '',
        verificationCode: '',
        firstName: '',
        lastName: '',
        username: '',
        dateOfBirth: '',
        country: '',
        city: '',
        gender: '',
        relationshipStatus: '',
        bio: '',
        lookingForGender: '',
        lookingForRelationshipStatus: '',
        distance: 50,
        minAge: 18,
        maxAge: 35,
        minHeight: 150,
        maxHeight: 190,
        password: '',
        video: null as string | null,
        photos: [null, null] as (string | null)[],
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSliderChange = (name: string, value: number[]) => {
        setFormData({ ...formData, [name]: value[0] });
    };

    const handleInterestToggle = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(item => item !== interest));
        } else {
            if (selectedInterests.length < 5) {
                setSelectedInterests([...selectedInterests, interest]);
            }
        }
    };

    const handleNextStep = () => {
        if (currentStep < 6) {
            setCurrentStep(currentStep + 1);
        } else {
            // Submit the form
            handleSubmit();
        }
    };

    const handlePrevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = () => {
        // Prepare final data with selected interests
        const finalData = {
            ...formData,
            interests: selectedInterests
        };

        console.log("Registration submitted:", finalData);
        // Here you would typically send the data to your backend
        alert(`Registration Submitted! Check the browser console for form data.`);
    };

    const handleVerification = () => {
        // Here you would typically verify the code with your backend
        console.log("Verifying code:", formData.verificationCode);
        handleNextStep();
    };

    // Move to next step
    const handleNext = () => setCurrentStep((prev) => prev + 1);

    // Handle video upload
    const handleVideoUpload = (file: File) => {
        const url = URL.createObjectURL(file);
        setFormData((prev) => ({ ...prev, video: url }));
    };

    // Remove video
    const handleRemoveVideo = () => {
        setFormData((prev) => ({ ...prev, video: null }));
    };

    // Handle photo upload (by index)
    const handlePhotoUpload = (index: number, file: File) => {
        const url = URL.createObjectURL(file);
        setFormData((prev) => {
            const updated = [...prev.photos];
            updated[index] = url;
            return { ...prev, photos: updated };
        });
    };

    // Remove photo (by index)
    const handleRemovePhoto = (index: number) => {
        setFormData((prev) => {
            const updated = [...prev.photos];
            updated[index] = null;
            return { ...prev, photos: updated };
        });
    };


    const StepIndicator = () => {
        if (currentStep < 3) return null;
        if (currentStep === 7) return null

        return (
            <div className="flex items-center justify-center gap05 mb-6">
                <div className="flex space-x-4 items-center justify-center">
                    {[3, 4, 5, 6].map((step) => (
                        <div key={step} className="flex flex-col items-center">
                            <div className={`w-10 h-3 rounded-full flex items-center justify-center ${currentStep === step ? 'bg-purple-600/30 border border-purple-600/70 text-white' :
                                currentStep > step ? 'bg-purple-500 text-white' : 'bg-zinc-700 text-zinc-400'
                                }`} />
                        </div>
                    ))}
                </div>
                <span className="text-sm text-zinc-400 ml-3">{currentStep - 2}/4</span>
            </div>
        );
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (

                    <div className="space-y-5">
                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Email Address</label>
                            <GlassInputWrapper>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </GlassInputWrapper>
                        </div>

                        <Button
                            onClick={handleNextStep}
                            size={"lg"}
                            className="animate-element animate-delay-600 w-full rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r mt-10 from-primary to-secondary"
                        >
                            Continue
                        </Button>
                    </div>
                );

            case 2:
                return (
                    <div className="space-y-5">
                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Verification Code</label>
                            <GlassInputWrapper>
                                <input
                                    name="verificationCode"
                                    type="text"
                                    placeholder="Enter verification code"
                                    className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                    value={formData.verificationCode}
                                    onChange={handleInputChange}
                                />
                            </GlassInputWrapper>
                            <p className="text-xs text-zinc-400">We've sent a verification code to your email</p>
                        </div>

                        <Button
                            onClick={handleVerification}
                            size={"lg"}
                            className="animate-element animate-delay-600 w-full rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r mt-10 from-primary to-secondary"
                        >
                            Verify Email
                        </Button>
                    </div>
                );

            case 3:
                return (
                    <div className="space-y-5 w-full">
                        <div className='mb-5'>
                            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight font-sans">Create a Profile</h1>
                            <p className="animate-element animate-delay-200 text-zinc-400">Complete your profile to find better matches</p>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">First Name</label>
                                <GlassInputWrapper>
                                    <input
                                        name="firstName"
                                        type="text"
                                        placeholder="First name"
                                        className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                    />
                                </GlassInputWrapper>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Last Name</label>
                                <GlassInputWrapper>
                                    <input
                                        name="lastName"
                                        type="text"
                                        placeholder="Last name"
                                        className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                    />
                                </GlassInputWrapper>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Username</label>
                                <GlassInputWrapper>
                                    <input
                                        name="username"
                                        type="text"
                                        placeholder="Username"
                                        className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                        value={formData.username}
                                        onChange={handleInputChange}
                                    />
                                </GlassInputWrapper>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Date of Birth</label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <GlassInputWrapper>
                                            <button
                                                className={cn(
                                                    "w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-left font-normal",
                                                    !date && "text-zinc-500"
                                                )}
                                            >
                                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </button>
                                        </GlassInputWrapper>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            disabled={(date) =>
                                                date > new Date() || date < new Date("1900-01-01")
                                            }
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Country</label>
                                <Select onValueChange={(value) => handleSelectChange('country', value)}>
                                    <SelectTrigger className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 h-auto focus:ring-purple-400 focus:ring-offset-zinc-950">
                                        <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {countries.map((country) => (
                                            <SelectItem key={country.name} value={country.name}>
                                                {country.flag} {country.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">City</label>
                                <GlassInputWrapper>
                                    <input
                                        name="city"
                                        type="text"
                                        placeholder="City"
                                        className="w-full bg-transparent text-sm px-4 py-2 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                    />
                                </GlassInputWrapper>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Gender</label>
                                <Select onValueChange={(value) => handleSelectChange('gender', value)}>
                                    <SelectTrigger className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 h-auto focus:ring-purple-400 focus:ring-offset-zinc-950">
                                        <SelectValue placeholder="Select gender" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {genders.map((gender) => (
                                            <SelectItem key={gender} value={gender}>
                                                {gender}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Relationship Status</label>
                                <Select onValueChange={(value) => handleSelectChange('relationshipStatus', value)}>
                                    <SelectTrigger className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 h-auto focus:ring-purple-400 focus:ring-offset-zinc-950">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {relationshipStatuses.map((status) => (
                                            <SelectItem key={status} value={status}>
                                                {status}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Bio (optional)</label>
                            <Textarea
                                name="bio"
                                placeholder="Tell us a bit about yourself"
                                className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 focus:outline-none text-white placeholder-zinc-500 focus:border-purple-400/70 focus:bg-purple-900/10"
                                rows={4}
                                value={formData.bio}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="flex justify-between mt-6">
                            <Button
                                onClick={handlePrevStep}
                                variant="outline"
                                className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" /> Back
                            </Button>
                            <Button
                                onClick={handleNextStep}
                                size={"lg"}
                                className="rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r from-primary to-secondary"
                            >
                                Continue <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                );

            case 4:
                return (
                    <div className="space-y-5">
                        <div className='mb-5'>
                            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight font-sans">Select up to 5 interests</h1>
                            <p className="animate-element animate-delay-200 text-zinc-400">Your interests shape your vibe. Pick what feels like you.</p>
                        </div>
                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Select up to 5 interests</label>
                            <div className="flex flex-wrap gap-3 mt-2">
                                {interests.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        className={`px-4 py-2 rounded-full text-sm transition-colors ${selectedInterests.includes(interest)
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                                            }`}
                                        onClick={() => handleInterestToggle(interest)}
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>
                            <p className="text-xs text-zinc-400 mt-3">
                                {selectedInterests.length} of 5 selected
                            </p>
                        </div>

                        <div className="flex justify-between mt-6">
                            <Button
                                onClick={handlePrevStep}
                                variant="outline"
                                className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" /> Back
                            </Button>
                            <Button
                                onClick={handleNextStep}
                                size={"lg"}
                                className="rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r from-primary to-secondary"
                            >
                                Continue <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                );

            case 5:
                return (
                    <div className="space-y-5">
                        <div className='mb-5'>
                            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight font-sans">Who are you looking to meet?</h1>
                            <p className="animate-element animate-delay-200 text-zinc-400">The better we know your preferences, the better the matches.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Looking for Gender</label>
                                <Select onValueChange={(value) => handleSelectChange('lookingForGender', value)}>
                                    <SelectTrigger className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 h-auto focus:ring-purple-400 focus:ring-offset-zinc-950">
                                        <SelectValue placeholder="Select gender" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {genders.map((gender) => (
                                            <SelectItem key={gender} value={gender}>
                                                {gender}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                                <label className="text-sm font-medium text-zinc-400">Relationship Status</label>
                                <Select onValueChange={(value) => handleSelectChange('lookingForRelationshipStatus', value)}>
                                    <SelectTrigger className="w-full rounded-xs border border-zinc-700 bg-zinc-900/60 backdrop-blur-sm text-sm p-4 h-auto focus:ring-purple-400 focus:ring-offset-zinc-950">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {relationshipStatuses.map((status) => (
                                            <SelectItem key={status} value={status}>
                                                {status}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Distance: {formData.distance} km</label>
                            <Slider
                                defaultValue={[formData.distance]}
                                max={100}
                                step={5}
                                onValueChange={(value) => handleSliderChange('distance', value)}
                                className="mt-2"
                            />
                        </div>

                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Age Range: {formData.minAge} - {formData.maxAge}</label>
                            <div className="grid grid-cols-2 gap-4 mt-2">
                                <div>
                                    <label className="text-xs text-zinc-400">Min Age</label>
                                    <Slider
                                        defaultValue={[formData.minAge]}
                                        min={18}
                                        max={80}
                                        step={1}
                                        onValueChange={(value) => handleSliderChange('minAge', value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-zinc-400">Max Age</label>
                                    <Slider
                                        defaultValue={[formData.maxAge]}
                                        min={18}
                                        max={80}
                                        step={1}
                                        onValueChange={(value) => handleSliderChange('maxAge', value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="animate-element animate-delay-300 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Height Range: {formData.minHeight} - {formData.maxHeight} cm</label>
                            <div className="grid grid-cols-2 gap-4 mt-2">
                                <div>
                                    <label className="text-xs text-zinc-400">Min Height</label>
                                    <Slider
                                        defaultValue={[formData.minHeight]}
                                        min={100}
                                        max={220}
                                        step={1}
                                        onValueChange={(value) => handleSliderChange('minHeight', value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-zinc-400">Max Height</label>
                                    <Slider
                                        defaultValue={[formData.maxHeight]}
                                        min={100}
                                        max={220}
                                        step={1}
                                        onValueChange={(value) => handleSliderChange('maxHeight', value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between mt-6">
                            <Button
                                onClick={handlePrevStep}
                                variant="outline"
                                className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" /> Back
                            </Button>
                            <Button
                                onClick={handleNextStep}
                                size={"lg"}
                                className="rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r from-primary to-secondary"
                            >
                                Continue <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                );

            case 6:
                return (
                    <div className="flex flex-col items-center w-full">
                        <h2 className="text-2xl font-semibold text-center mb-2">
                            Upload an intro video and Photos
                        </h2>
                        <p className="text-zinc-400 text-center mb-6">
                            To boost your match potential, upload an intro video and photos.
                        </p>

                        {/* Video Upload */}
                        <div className="w-full max-w-sm mb-6">
                            {formData.video ? (
                                <div className="relative">
                                    <video
                                        src={formData.video}
                                        controls
                                        className="rounded-xl w-full h-48 object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormData({ ...formData, video: null })
                                        }
                                        className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 text-xs rounded"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-500/50 rounded-xl h-48 cursor-pointer">
                                    <span className="text-purple-400">+ Upload Video</span>
                                    <input
                                        type="file"
                                        accept="video/*"
                                        className="hidden"
                                        onChange={(e) =>
                                            e.target.files?.[0] &&
                                            setFormData({
                                                ...formData,
                                                video: URL.createObjectURL(e.target.files[0]),
                                            })
                                        }
                                    />
                                </label>
                            )}
                        </div>

                        {/* Photo Upload */}
                        <div className="grid grid-cols-2 gap-4 mb-6 w-full max-w-sm">
                            {formData.photos.map((photo, index) =>
                                photo ? (
                                    <div key={index} className="relative">
                                        <img
                                            src={photo}
                                            alt={`Photo ${index}`}
                                            className="rounded-xl w-full h-32 object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const updated = [...formData.photos];
                                                updated[index] = null;
                                                setFormData({ ...formData, photos: updated });
                                            }}
                                            className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 text-xs rounded"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        key={index}
                                        className="flex items-center justify-center border-2 border-dashed border-purple-500/50 rounded-xl h-32 cursor-pointer"
                                    >
                                        <span className="text-purple-400 text-lg">+</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                if (e.target.files?.[0]) {
                                                    const updated = [...formData.photos];
                                                    updated[index] = URL.createObjectURL(e.target.files[0]);
                                                    setFormData({ ...formData, photos: updated });
                                                }
                                            }}
                                        />
                                    </label>
                                )
                            )}
                        </div>

                        {/* Requirements */}
                        <div className="text-zinc-400 text-sm space-y-2 mb-6 max-w-sm">
                            <p>Your introduction video must contain the following:</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Your name and location</li>
                                <li>Quick fact about yourself</li>
                                <li>Your hobbies</li>
                                <li>Your relationship status</li>
                            </ul>
                            <p className="mt-2">
                                NB: Total video should be under 60 seconds and under 10MB
                            </p>
                        </div>

                        <Button
                            type="button"
                            size="lg"
                            className="w-full max-w-sm rounded-lg py-3 font-medium text-white bg-gradient-to-r from-primary to-secondary"
                            onClick={handleNext}
                        >
                            Continue
                        </Button>
                    </div>
                );
            case 7:
                return (
                    <div className="space-y-5 w-full">
                        <div className="animate-element animate-delay-400 gap-3 flex flex-col">
                            <label className="text-sm font-medium text-zinc-400">Password</label>
                            <GlassInputWrapper>
                                <div className="relative">
                                    <input
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Create a password"
                                        className="w-full bg-transparent text-sm p-4 pr-12 rounded-xs focus:outline-none text-white placeholder-zinc-500"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                    />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-3 flex items-center">
                                        {showPassword ? <EyeOff className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" /> : <Eye className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />}
                                    </button>
                                </div>
                            </GlassInputWrapper>
                        </div>

                        <div className="flex justify-between mt-6 gap-10">
                            <Button
                                onClick={handlePrevStep}
                                variant="outline"
                                className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" /> Back
                            </Button>
                            <Button
                                onClick={handleNextStep}
                                size={"lg"}
                                className="rounded-lg py-3 font-medium text-white transition-colors bg-gradient-to-r from-primary to-secondary"
                            >
                                Create Account
                            </Button>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="dark h-screen flex flex-col md:flex-row font-sans w-screen bg-gradient-to-br from-zinc-950 via-zinc-950 to-background text-white">
            {/* Left column: registration form */}
            {/* Right column: hero image + testimonials */}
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
            <section className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">
                <Image
                    src={require("@/assets/logo-and-text.svg")}
                    alt="logo"
                    className="mt-[2rem] mb-6"
                />
                <div className='flex items-center justify-center'>
                    <div className="w-full max-w-lg scale-85">
                        <div className="flex flex-col gap-6 w-full">


                            <StepIndicator />

                            {renderStep()}

                            {currentStep === 1 && (
                                <>

                                    <div className="animate-element animate-delay-700 relative flex items-center justify-center">
                                        <span className="w-full border-t border-zinc-700"></span>
                                        <span className="px-4 text-sm text-zinc-400 bg-zinc-950 absolute">Or continue with</span>
                                    </div>

                                    <div className="animate-element animate-delay-800 grid grid-cols-2 gap-3">
                                        <Button
                                            onClick={onGoogleSignIn}
                                            variant="outline"
                                            className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                                        >
                                            <GoogleIcon /> Google
                                        </Button>
                                        <Button
                                            onClick={onGithubSignIn}
                                            variant="outline"
                                            className="rounded-lg py-3 font-medium text-white border-zinc-700 hover:bg-zinc-800"
                                        >
                                            <GitHubIcon /> GitHub
                                        </Button>
                                    </div>

                                    <p className="animate-element animate-delay-900 text-center text-sm text-zinc-400">
                                        Already have an account?{" "}
                                        <a
                                            href="/login"
                                            onClick={(e) => { e.preventDefault(); onCreateAccount?.(); }}
                                            style={{ color: "#B95AFB", textDecoration: "underline", transition: "color 0.2s" }}
                                        >
                                            Sign In
                                        </a>
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const sampleTestimonials: Testimonial[] = [
    {
        avatarSrc: "https://randomuser.me/api/portraits/women/57.jpg",
        name: "Sarah Chen",
        handle: "@sarahdigital",
        text: "Amazing platform! The user experience is seamless and the features are exactly what I needed."
    },
    {
        avatarSrc: "https://randomuser.me/api/portraits/men/64.jpg",
        name: "Marcus Johnson",
        handle: "@marcustech",
        text: "This service has transformed how I work. Clean design, powerful features, and excellent support."
    },
    {
        avatarSrc: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "David Martinez",
        handle: "@davidcreates",
        text: "I've tried many platforms, but this one stands out. Intuitive, reliable, and genuinely helpful for productivity."
    },
];

const AuthFormDemo = () => {
    const router = useRouter()
    const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        console.log("Registration submitted:", data);
        alert(`Registration Submitted! Check the browser console for form data.`);
    };

    const handleGoogleSignIn = () => {
        console.log("Continue with Google clicked");
        alert("Continue with Google clicked");
    };

    const handleResetPassword = () => {
        alert("Reset Password clicked");
    }

    const handleCreateAccount = () => {
        router.push('/login');
    }

    return (
        <div className="dark bg-zinc-950 text-white">
            <AuthForm
                heroImageSrc={require('@/assets/Image.svg')}
                testimonials={sampleTestimonials}
                onSignIn={handleSignIn}
                onGoogleSignIn={handleGoogleSignIn}
                onResetPassword={handleResetPassword}
                onCreateAccount={handleCreateAccount}
            />
        </div>
    );
};

export default AuthFormDemo;