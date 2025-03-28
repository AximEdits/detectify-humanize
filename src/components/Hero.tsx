
import React from 'react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="gradient-text">Detect</span> and <span className="gradient-text">Humanize</span> AI Content
            </h1>
            <p className="mx-auto max-w-[700px] text-authormark-gray-500 md:text-xl">
              The most accurate tool for identifying AI-generated content while offering
              powerful humanization features to make text appear more natural.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="gradient-bg hover:bg-authormark-blue-800 text-white px-8 py-6 text-lg">
              Try It Free
            </Button>
            <Button variant="outline" className="px-8 py-6 text-lg">
              Learn More
            </Button>
          </div>
          <div className="mt-12 w-full max-w-4xl mx-auto rounded-2xl border shadow-lg overflow-hidden">
            <div className="bg-white p-1">
              <div className="flex items-center px-4 py-2 border-b">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="mx-auto text-sm text-authormark-gray-500">
                  authormark.app
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-b-xl">
                <div className="animate-pulse flex justify-center">
                  <div className="h-64 w-full max-w-3xl bg-gradient-to-r from-slate-200 to-slate-100 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
