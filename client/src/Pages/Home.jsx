// import React, { useState, useEffect } from 'react';
// import {
//   Sparkles,
//   Mic,
//   Users,
//   Download,
//   BookOpen,
//   Zap,
//   Volume2,
//   Play,
//   Star,
//   ArrowRight,
//   CheckCircle2
// } from 'lucide-react';
// import { Link } from "react-router-dom";

// const Home = () => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   const features = [
//     {
//       icon: <Sparkles className="w-6 h-6 text-purple-400" />,
//       title: "Generative Narratives",
//       description: "Proprietary AI engines blend fantasy, sci-fi, and mystery into coherent, engaging plots tailored to your prompts.",
//       tag: "Core Tech"
//     },
//     {
//       icon: <Volume2 className="w-6 h-6 text-blue-400" />,
//       title: "Neural Voice Engine",
//       description: "Ultra-realistic text-to-speech with emotive mapping, offering 50+ distinct character voices and dialects.",
//       tag: "Audio"
//     },
//     {
//       icon: <Users className="w-6 h-6 text-pink-400" />,
//       title: "Avatar Companion",
//       description: "Interactive 3D avatars that lip-sync and emote in real-time as the story unfolds on screen.",
//       tag: "Visual"
//     },
//     {
//       icon: <Download className="w-6 h-6 text-emerald-400" />,
//       title: "Multi-Format Export",
//       description: "Seamlessly export to MP3 audiobooks, PDF manuscripts, or shareable web links.",
//       tag: "Utility"
//     }
//   ];

//   const steps = [
//     { number: "01", title: "Prompt", desc: "Define genre & tone" },
//     { number: "02", title: "Generate", desc: "AI weaves the plot" },
//     { number: "03", title: "Narrate", desc: "Voice & Avatar sync" },
//     { number: "04", title: "Publish", desc: "Export & Share" }
//   ];

//   const stats = [
//     { label: "Stories Created", value: "1.2M+" },
//     { label: "Active Writers", value: "50k+" },
//     { label: "Avg. Rating", value: "4.9/5" },
//   ];

//   const testimonials = [
//     {
//       text: "Epistoria transformed how I write bedtime stories for my kids. The voice acting is frighteningly good.",
//       author: "Sarah J.",
//       role: "Parent & Educator"
//     },
//     {
//       text: "As an indie author, using this for brainstorming plot twists has been a game changer for my workflow.",
//       author: "Marcus Chen",
//       role: "Sci-Fi Writer"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-purple-500/30 overflow-x-hidden">

//       {/* Background Grid Pattern */}
//       <div className="fixed inset-0 z-0 pointer-events-none">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
//         <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-purple-500 opacity-20 blur-[100px]"></div>
//         <div className="absolute right-0 bottom-0 -z-10 h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>
//       </div>

//       {/* Hero Section */}
//       <section className="relative z-10 pt-32 pb-20 px-6">
//         <div className="max-w-7xl mx-auto flex flex-col items-center text-center">

//           {/* Badge */}
//           <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
//             <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase mb-6">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
//               </span>
//               V2.0 Now Live
//             </span>
//           </div>

//           {/* Main Title */}
//           <h1 className={`text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             Epistoria
//           </h1>

//           {/* Subtitle */}
//           <p className={`text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             The next generation of AI storytelling. Turn abstract ideas into immersive audio-visual narratives in seconds.
//           </p>

//           {/* Buttons */}
//           <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             <Link to="/signup">
//             <button className="group relative px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center gap-2">
//               Start Creating Free
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//             </button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="relative z-10 border-y border-white/5 bg-slate-950/50 backdrop-blur-sm">
//         <div className="max-w-7xl mx-auto px-6 py-12">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
//             {stats.map((stat, idx) => (
//               <div key={idx} className="pt-4 md:pt-0">
//                 <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
//                 <div className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Feature Grid */}
//       <section className="relative z-10 py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="mb-16 text-center">
//             <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 mx-auto">Crafted for Creators</h2>
//             <p className="text-slate-400 max-w-xl mx-auto text-center">Powerful tools designed to remove writer's block and bring stories to life visually and audibly.</p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="group relative bg-slate-900/40 border border-white/10 rounded-2xl p-8 hover:bg-slate-900/60 transition-all hover:border-purple-500/30 overflow-hidden"
//               >
//                 <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
//                   <span className="text-xs font-mono text-purple-400 border border-purple-500/30 px-2 py-1 rounded bg-purple-500/10">
//                     {feature.tag}
//                   </span>
//                 </div>
//                 <div className="mb-6 inline-flex p-3 rounded-xl bg-slate-800 border border-white/5 group-hover:scale-110 transition-transform duration-300">
//                   {feature.icon}
//                 </div>
//                 <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
//                 <p className="text-slate-400 leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Workflow Section */}
//       <section className="relative z-10 py-24 px-6 bg-slate-900/20">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">From Prompt to Production</h2>
//           </div>

//           <div className="relative">
//              {/* Connector Line (Desktop) */}
//             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -translate-y-1/2 z-0"></div>

//             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
//               {steps.map((step, idx) => (
//                 <div key={idx} className="bg-slate-950 border border-white/10 p-6 rounded-xl text-center hover:transform hover:-translate-y-2 transition-transform duration-300 shadow-xl">
//                   <div className="w-12 h-12 mx-auto bg-slate-900 rounded-full flex items-center justify-center border border-purple-500/30 text-purple-400 font-bold mb-4 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
//                     {step.number}
//                   </div>
//                   <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
//                   <p className="text-sm text-slate-400">{step.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="relative z-10 py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">Loved by Storytellers</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {testimonials.map((t, i) => (
//               <div key={i} className="bg-gradient-to-br from-slate-900 to-slate-900/50 p-8 rounded-2xl border border-white/5">
//                 <div className="flex gap-1 mb-4">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
//                   ))}
//                 </div>
//                 <p className="text-lg text-slate-300 italic mb-6">"{t.text}"</p>
//                 <div className="flex items-center gap-4">
//                   <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
//                     {t.author.charAt(0)}
//                   </div>
//                   <div>
//                     <div className="text-white font-semibold">{t.author}</div>
//                     <div className="text-sm text-slate-500">{t.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Bottom CTA */}
//       <section className="relative z-10 py-20 px-6">
//         <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-md overflow-hidden">
//           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500"></div>

//           <h2 className="text-4xl font-bold text-white mb-6">Ready to write your masterpiece?</h2>
//           <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
//             Join thousands of users creating audiobooks and animated stories daily. No credit card required.
//           </p>

//          <div className="flex flex-col sm:flex-row justify-center gap-4">
//   <Link to="/signup">
//     <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-colors shadow-lg">
//       Get Started Now
//     </button>
//   </Link>
// </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Home;
import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Mic,
  Users,
  Download,
  Volume2,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Globe,
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Carousel Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 3000); // Change slide every 6 seconds
    return () => clearInterval(timer);
  }, [currentTestimonial]);

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      title: "Generative Narratives",
      description:
        "Proprietary AI engines blend fantasy, sci-fi, and mystery into coherent, engaging plots tailored to your prompts.",
      tag: "Core Tech",
    },
    {
      icon: <Volume2 className="w-6 h-6 text-blue-400" />,
      title: "Neural Voice Engine",
      description:
        "Ultra-realistic text-to-speech with emotive mapping, offering 50+ distinct character voices and dialects.",
      tag: "Audio",
    },
    {
      icon: <Users className="w-6 h-6 text-pink-400" />,
      title: "Avatar Companion",
      description:
        "Interactive 3D avatars that lip-sync and emote in real-time as the story unfolds on screen.",
      tag: "Visual",
    },
    {
      icon: <Download className="w-6 h-6 text-emerald-400" />,
      title: "Multi-Format Export",
      description:
        "Seamlessly export to MP3 audiobooks, PDF manuscripts, or shareable web links.",
      tag: "Utility",
    },
  ];

  const steps = [
    { number: "01", title: "Prompt", desc: "Define genre & tone" },
    { number: "02", title: "Generate", desc: "AI weaves the plot" },
    { number: "03", title: "Narrate", desc: "Voice & Avatar sync" },
    { number: "04", title: "Publish", desc: "Export & Share" },
  ];

  const stats = [
    { label: "Stories Created", value: "1.2M+" },
    { label: "Active Writers", value: "50k+" },
    { label: "Avg. Rating", value: "4.9/5" },
  ];

  const testimonials = [
    {
      text: "Epistoria transformed how I write bedtime stories for my kids. The voice acting is frighteningly good, and the avatars make it feel like a movie.",
      author: "Sarah Jenkins",
      role: "Parent & Educator",
      company: "MomBlog Daily",
    },
    {
      text: "As an indie author, using this for brainstorming plot twists has been a game changer. It breaks writer's block instantly.",
      author: "Marcus Chen",
      role: "Sci-Fi Writer",
      company: "Nebula Press",
    },
    {
      text: "The API integration allows us to generate dynamic storylines for our D&D campaigns on the fly. Absolutely mind-blowing tech.",
      author: "Elena Rodriguez",
      role: "Game Master",
      company: "Tabletop RPGs",
    },
    {
      text: "I use the neural voice engine for my podcast intros. It sounds more human than some of the freelancers I've hired.",
      author: "David Thorne",
      role: "Podcaster",
      company: "Tech Talk Weekly",
    },
  ];

  const faqs = [
    {
      q: "Is the content copyright free?",
      a: "Yes! You own 100% of the commercial rights to any story, audio, or character you generate on our paid plans.",
    },
    {
      q: "Can I clone my own voice?",
      a: "Absolutely. Our Pro tier allows for instant voice cloning with just 30 seconds of sample audio.",
    },
    {
      q: "What formats can I export?",
      a: "We support PDF, EPUB, MP3, WAV, and MP4 (for video avatars).",
    },
    {
      q: "Is there a free trial?",
      a: "Yes, every new account gets 500 generation credits for free, no credit card required.",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-purple-500 opacity-20 blur-[100px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <div
            className={`transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase mb-6 hover:bg-purple-500/20 transition-colors cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              V2.0 Now Live
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Epistoria
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            The next generation of AI storytelling. Turn abstract ideas into
            immersive audio-visual narratives in seconds.
          </p>

          {/* Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <Link to="/signup">
              <button className="group relative px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center gap-2">
                Start Creating Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 border-y border-white/5 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="pt-4 md:pt-0">
                <div className="text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Strip (New Element) */}
      <section className="relative z-10 py-10 overflow-hidden bg-slate-900/30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-slate-500 uppercase tracking-widest mb-6 font-semibold">
            Powering creators at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text placeholders as logos for demo purposes */}
            {["Vertex", "Nova", "Spherule", "Global", "Acme AI"].map((logo) => (
              <span
                key={logo}
                className="text-xl font-bold font-mono text-white/60 hover:text-white cursor-pointer"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 mx-auto">
              Crafted for Creators
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-center">
              Powerful tools designed to remove writer's block and bring stories
              to life visually and audibly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-slate-900/40 border border-white/10 rounded-2xl p-8 hover:bg-slate-900/60 transition-all hover:border-purple-500/30 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-mono text-purple-400 border border-purple-500/30 px-2 py-1 rounded bg-purple-500/10">
                    {feature.tag}
                  </span>
                </div>
                <div className="mb-6 inline-flex p-3 rounded-xl bg-slate-800 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="relative z-10 py-24 px-6 bg-slate-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              From Prompt to Production
            </h2>
            <p className="text-slate-400">
              Create professional results in four simple steps
            </p>
          </div>

          <div className="relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-white/10 p-6 rounded-xl text-center hover:transform hover:-translate-y-2 transition-transform duration-300 shadow-xl group"
                >
                  <div className="w-12 h-12 mx-auto bg-slate-900 rounded-full flex items-center justify-center border border-purple-500/30 text-purple-400 font-bold mb-4 shadow-[0_0_15px_rgba(168,85,247,0.15)] group-hover:bg-purple-500/10 transition-colors">
                    {step.number}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New Testimonials Carousel */}
      <section className="relative z-10 py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-white">
            Loved by Storytellers
          </h2>

          <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-900/40 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl">
            {/* Carousel Content */}
            <div
              className="min-h-[250px] flex flex-col justify-center items-center text-center transition-opacity duration-500 ease-in-out"
              key={currentTestimonial}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-md"
                  />
                ))}
              </div>

              <p className="text-xl md:text-3xl text-slate-200 leading-relaxed font-light mb-8 max-w-4xl italic">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-400 to-slate-900 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {testimonials[currentTestimonial].author.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-white font-bold text-lg">
                    {testimonials[currentTestimonial].author}
                  </div>
                  <div className="text-sm text-purple-300 flex items-center gap-2">
                    {testimonials[currentTestimonial].role}
                    <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                    <span className="text-slate-400">
                      {testimonials[currentTestimonial].company}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-110 transition-all text-white hidden md:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-110 transition-all text-white hidden md:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentTestimonial === idx
                      ? "w-8 bg-purple-500"
                      : "w-2 bg-slate-600 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New FAQ Section */}
      <section className="relative z-10 py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl bg-slate-900/30 overflow-hidden transition-all duration-300 hover:border-purple-500/30"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between text-white font-semibold hover:bg-white/5 transition-colors"
              >
                {faq.q}
                {openFaq === index ? (
                  <Minus className="w-5 h-5 text-purple-400" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400" />
                )}
              </button>
              <div
                className={`px-6 text-slate-400 overflow-hidden transition-all duration-300 ease-in-out ${
                  openFaq === index
                    ? "max-h-40 py-4 opacity-100"
                    : "max-h-0 py-0 opacity-0"
                }`}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-md overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500"></div>

          {/* Decorative floating blobs */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-all"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all"></div>

          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to write your masterpiece?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users creating audiobooks and animated stories
            daily. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/signup">
              <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-colors shadow-lg">
                Get Started Now
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
