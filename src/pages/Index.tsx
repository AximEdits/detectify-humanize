
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import TextAnalyzer from '@/components/TextAnalyzer';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <TextAnalyzer />
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-authormark-blue-100 px-3 py-1 text-sm text-authormark-blue-700">
                  How It Works
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Sophisticated Technology, Simple to Use
                </h2>
                <p className="max-w-[900px] text-authormark-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  AuthorMark uses advanced machine learning and linguistic analysis to provide unparalleled accuracy in AI content detection.
                </p>
              </div>
            </div>
            
            <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="flex flex-col items-center text-center space-y-4 p-6">
                <div className="rounded-full bg-authormark-blue-100 p-4">
                  <span className="text-3xl font-bold text-authormark-blue-700">1</span>
                </div>
                <h3 className="text-xl font-bold">Submit Your Text</h3>
                <p className="text-authormark-gray-500">
                  Paste your content or upload a document to our secure platform for analysis.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-4 p-6">
                <div className="rounded-full bg-authormark-blue-100 p-4">
                  <span className="text-3xl font-bold text-authormark-blue-700">2</span>
                </div>
                <h3 className="text-xl font-bold">Advanced Analysis</h3>
                <p className="text-authormark-gray-500">
                  Our algorithms analyze linguistic patterns, perplexity, burstiness, and more.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-4 p-6">
                <div className="rounded-full bg-authormark-blue-100 p-4">
                  <span className="text-3xl font-bold text-authormark-blue-700">3</span>
                </div>
                <h3 className="text-xl font-bold">Get Results & Humanize</h3>
                <p className="text-authormark-gray-500">
                  View detailed detection results and optional humanization suggestions.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-authormark-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-authormark-blue-100 px-3 py-1 text-sm text-authormark-blue-700">
                  Pricing
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Simple, Transparent Pricing
                </h2>
                <p className="max-w-[900px] text-authormark-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose the plan that works best for your needs with no hidden fees.
                </p>
              </div>
            </div>
            
            <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="flex flex-col p-6 bg-white rounded-xl border shadow-sm">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Free</h3>
                  <p className="text-authormark-gray-500">Get started with basic detection</p>
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-authormark-gray-500">/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>1,000 characters per analysis</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Basic detection features</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>10 analyses per day</span>
                  </li>
                </ul>
                <button className="mt-6 py-2 px-4 border border-authormark-blue-700 text-authormark-blue-700 rounded-lg hover:bg-authormark-blue-50 transition-colors">
                  Get Started
                </button>
              </div>
              
              <div className="flex flex-col p-6 bg-white rounded-xl border-2 border-authormark-blue-500 shadow-lg relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-authormark-blue-700 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Pro</h3>
                  <p className="text-authormark-gray-500">Perfect for professionals</p>
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$29</span>
                  <span className="text-authormark-gray-500">/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Unlimited characters</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Advanced detection & humanization</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>100 analyses per day</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Document history & management</span>
                  </li>
                </ul>
                <button className="mt-6 py-2 px-4 gradient-bg text-white rounded-lg hover:bg-authormark-blue-800 transition-colors">
                  Sign Up
                </button>
              </div>
              
              <div className="flex flex-col p-6 bg-white rounded-xl border shadow-sm">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Enterprise</h3>
                  <p className="text-authormark-gray-500">For teams and organizations</p>
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Everything in Pro plan</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Team management</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>API access</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Dedicated support</span>
                  </li>
                </ul>
                <button className="mt-6 py-2 px-4 border border-authormark-blue-700 text-authormark-blue-700 rounded-lg hover:bg-authormark-blue-50 transition-colors">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
