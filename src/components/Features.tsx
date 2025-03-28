
import React from 'react';
import { 
  Search, 
  RefreshCw, 
  BarChart4, 
  Users, 
  FolderCheck 
} from 'lucide-react';

const features = [
  {
    icon: <Search className="h-10 w-10 text-authormark-blue-600" />,
    title: "AI Content Detection",
    description: "Sophisticated detection engine that analyzes text patterns, perplexity, burstiness, and linguistic markers.",
    details: [
      "Multiple detection algorithms working in parallel",
      "Visual highlighting of suspected AI text",
      "Support for various AI models (GPT, Claude, Bard)",
      "Detailed confidence scores and breakdowns"
    ]
  },
  {
    icon: <RefreshCw className="h-10 w-10 text-authormark-blue-600" />,
    title: "Content Humanization",
    description: "Smart rewriting tools to make AI-generated content appear more natural and human-written.",
    details: [
      "Multiple humanization styles",
      "Adjustable humanization levels",
      "Before/after comparison view",
      "Selective paragraph humanization"
    ]
  },
  {
    icon: <BarChart4 className="h-10 w-10 text-authormark-blue-600" />,
    title: "Content Analysis",
    description: "Comprehensive text analysis with readability metrics, style assessment, and more.",
    details: [
      "Readability scores (Flesch-Kincaid, etc.)",
      "Style analysis (formal vs informal)",
      "Vocabulary diversity scoring",
      "Emotion and tone detection"
    ]
  },
  {
    icon: <Users className="h-10 w-10 text-authormark-blue-600" />,
    title: "User Management",
    description: "Powerful user management with team collaboration features and detailed history.",
    details: [
      "Email and social login options",
      "Usage history and dashboards",
      "Team accounts with shared access",
      "API key management for developers"
    ]
  },
  {
    icon: <FolderCheck className="h-10 w-10 text-authormark-blue-600" />,
    title: "Document Management",
    description: "Organize, save, and track all your document analysis and modifications.",
    details: [
      "Save and tag analyzed documents",
      "Version history tracking",
      "Export results in multiple formats",
      "Folder organization system"
    ]
  },
];

const Features = () => {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-authormark-blue-100 px-3 py-1 text-sm text-authormark-blue-700">
              Features
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Everything You Need to Master AI Content
            </h2>
            <p className="max-w-[900px] text-authormark-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              AuthorMark provides a comprehensive suite of tools to detect, analyze, and humanize AI-generated content with unmatched accuracy.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 mt-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-start justify-between rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="space-y-4">
                {feature.icon}
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-authormark-gray-500">
                  {feature.description}
                </p>
                <ul className="space-y-2 pt-2">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-sm text-authormark-gray-600">
                      <span className="mr-2 h-1 w-1 rounded-full bg-authormark-blue-500"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
