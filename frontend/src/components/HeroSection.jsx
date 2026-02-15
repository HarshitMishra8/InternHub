import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, Sparkles } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-24 relative overflow-hidden'>\n            {/* Animated background elements */}\n            <div className='absolute inset-0 overflow-hidden pointer-events-none'>\n                <div className='absolute w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse -top-20 -left-20'></div>\n                <div className='absolute w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse -bottom-20 -right-20 delay-1000'></div>\n            </div>\n\n            <div className='flex flex-col gap-5 my-10 relative z-10'>\n                <span className='mx-auto px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 font-semibold flex items-center gap-2 w-fit animate-bounce'>\n                    <Sparkles className='h-4 w-4' />\n                    AI-Powered Internship Discovery\n                </span>\n                <h1 className='text-5xl md:text-6xl font-bold leading-tight'>\n                    Discover Internships<br /> \n                    Powered by <span className='bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>Intelligent Matching</span>\n                </h1>\n                <p className='text-gray-600 text-lg max-w-2xl mx-auto'>\n                    Leverage AI to find perfect internship opportunities that match your skills, interests, and career goals. Upload your resume and let our AI do the heavy lifting.\n                </p>\n                <div className='flex w-full md:w-[50%] shadow-2xl border border-purple-200 pl-4 rounded-full items-center gap-3 mx-auto bg-white hover:shadow-3xl hover:border-purple-400 transition duration-300 group'>\n                    <input\n                        type=\"text\"\n                        placeholder='Search by role, company, or skill'\n                        onChange={(e) => setQuery(e.target.value)}\n                        value={query}\n                        className='outline-none border-none w-full bg-transparent text-gray-700 placeholder-gray-400 group-hover:text-purple-700'\n                        onKeyPress={(e) => e.key === 'Enter' && searchJobHandler()}\n                    />\n                    <Button onClick={searchJobHandler} className=\"rounded-r-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition duration-200 hover:scale-105\">\n                        <Search className='h-5 w-5' />\n                    </Button>\n                </div>\n            </div>\n        </div>\n    )
}

export default HeroSection