import React, { useState } from "react";
import {
  Search,
  BookOpen,
  Sparkles,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const Support = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I get the best results from the AI Story Generator?",
      answer:
        "Be as descriptive as possible in your prompt. Include details about the setting, character motivations, and the desired tone. Using our 'Tone' and 'Genre' dropdowns alongside your prompt helps the AI align with your vision.",
    },
    {
      question: "Can I download or share my generated stories?",
      answer:
        "Yes! Once a story is generated, you can use the toolbar above the text to download it as a PDF or standard text file. You can also save it directly to your Epistoria library.",
    },
    {
      question: "How are voice narrations generated?",
      answer:
        "We use advanced text-to-speech models. Simply click the Play button after your story is generated. Note that longer stories may take a few moments to synthesize the audio completely.",
    },
    {
      question: "Is my personal data and story content secure?",
      answer:
        "Absolutely. Your prompts and generated stories are private to your account. We do not use your personal, private stories to train public models without your explicit consent.",
    },
  ];

  const guides = [
    {
      icon: <BookOpen size={28} />,
      title: "Getting Started Guide",
      content: [
        {
          heading: "Creating Your Account",
          text: "Sign up with your email and a secure password. Once registered, you'll receive a welcome email to confirm your account. Log in anytime to access your stories and settings.",
        },
        {
          heading: "Navigating the App",
          text: "Use the sidebar on the left to move between pages: Home for the dashboard, Story Generator to create new stories, My Stories to browse your library, Voice Settings to customize narration, and this Support page for help.",
        },
        {
          heading: "Your First Story",
          text: 'Head to the Story Generator page. Select a Genre (Fantasy, Sci-Fi, Mystery, Romance, or Horror) and a Tone (Adventurous, Melancholic, Humorous, Dark, or Inspiring). Write a descriptive prompt — for example: "A lost astronaut discovers an ancient civilization on a distant moon" — and click Generate.',
        },
        {
          heading: "Saving & Viewing Stories",
          text: "After generation, your story appears on screen. Click Save to add it to your personal library under My Stories. You can revisit, edit, or delete saved stories anytime.",
        },
        {
          heading: "Audio Narration",
          text: "Click the Play button on any story to hear it narrated with realistic text-to-speech. You can choose from different voices in the Voice Settings page and generate audio previews before full narration.",
        },
        {
          heading: "Downloading Stories",
          text: "Export your stories as PDF files for reading offline or sharing. The download option is available in the toolbar after a story is generated or from your library.",
        },
      ],
    },
    {
      icon: <Sparkles size={28} />,
      title: "Prompt Engineering Tips",
      content: [
        {
          heading: "Be Specific & Descriptive",
          text: "Vague prompts produce generic stories. Include details about the setting, characters, conflict, and desired mood. Instead of 'write a fantasy story', try 'a young blacksmith discovers a cursed sword that whispers secrets of the dead in a kingdom ruled by eternal winter'.",
        },
        {
          heading: "Leverage Genre & Tone",
          text: "The Genre and Tone dropdowns are powerful tools. Mix unexpected combinations — a Horror story with a Humorous tone, or a Romance set in a Sci-Fi world. This diversity yields unique, memorable narratives.",
        },
        {
          heading: "Guide the Narrative Arc",
          text: "Suggest a structure in your prompt. For example: 'Start with a mysterious disappearance, build tension through a series of clues, and end with a twist revealing the culprit.' The AI follows your narrative cues closely.",
        },
        {
          heading: "Iterate & Regenerate",
          text: "Don't settle for the first result. Use the Regenerate button to get fresh variations of the same prompt. Each generation explores different plot directions, character voices, and pacing.",
        },
        {
          heading: "Example Prompts",
          text: '• Fantasy/Adventurous: "An orphaned cartographer discovers a hidden map to the last dragon sanctuary, but a shadowy guild will stop at nothing to claim it first." • Mystery/Dark: "A detective investigates a series of impossible crimes where each victim leaves behind a single playing card — all aces of spades." • Sci-Fi/Inspiring: "In a world where memories can be traded, a memory broker helps a grieving father recover his daughter\'s last day — only to find it was erased for a reason."',
        },
      ],
    },
  ];

  // Search filtering
  const query = searchQuery.toLowerCase().trim();
  const filteredGuides = guides
    .map((guide) => ({
      ...guide,
      content: guide.content.filter(
        (item) =>
          item.heading.toLowerCase().includes(query) ||
          item.text.toLowerCase().includes(query),
      ),
    }))
    .filter((guide) => guide.content.length > 0);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query),
  );

  const hasNoResults =
    query && filteredGuides.length === 0 && filteredFaqs.length === 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12 px-4 md:px-8">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header & Search */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How can we help?
          </h1>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Guides, tips, and answers to help you get the most out of Epistoria.
          </p>

          <div className="relative max-w-2xl mx-auto group">
            <Search
              className="absolute left-4 top-4 text-slate-500 group-focus-within:text-purple-400 transition-colors"
              size={20}
            />
            <input
              type="text"
              placeholder="Search for guides, tips, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all shadow-lg"
            />
          </div>
        </div>

        {/* No Results */}
        {hasNoResults && (
          <div className="text-center py-16 mb-8">
            <Search size={48} className="mx-auto text-slate-600 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              No results found
            </h3>
            <p className="text-slate-400">
              No guides or FAQs match &ldquo;{searchQuery}&rdquo;. Try a
              different keyword.
            </p>
          </div>
        )}

        {/* Guide Sections */}
        {!hasNoResults && (
          <div className="space-y-8 mb-12">
            {filteredGuides.map((guide, idx) => (
              <div
                key={idx}
                className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
                    {guide.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    {guide.title}
                  </h2>
                </div>

                <div className="space-y-5">
                  {guide.content.map((item, i) => (
                    <div key={i}>
                      <h3 className="text-lg font-semibold text-white mb-1.5 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                        {item.heading}
                      </h3>
                      <p className="text-slate-400 leading-relaxed pl-4">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FAQ Section */}
        {!hasNoResults && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageSquare size={24} className="text-blue-400" /> Frequently
              Asked Questions
            </h2>

            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between focus:outline-none"
                  >
                    <span className="font-medium text-slate-200 pr-4">
                      {faq.question}
                    </span>
                    {openFaq === idx ? (
                      <ChevronUp
                        size={20}
                        className="text-purple-400 flex-shrink-0"
                      />
                    ) : (
                      <ChevronDown
                        size={20}
                        className="text-slate-500 flex-shrink-0"
                      />
                    )}
                  </button>

                  <div
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? "max-h-48 pb-4 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;
