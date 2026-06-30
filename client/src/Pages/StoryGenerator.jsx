//worked with propely with add save story to mystory

// import React, { useState, useEffect, useRef } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   Sparkles,
//   MessageSquare,
//   Wand2,
//   RefreshCw,
//   Play,
//   Pause,
//   Download,
//   Share2,
//   ArrowLeft,
//   Settings2,
//   Volume2,
//   AlertCircle,
//   Bookmark,
// } from "lucide-react";

// const StoryGenerator = () => {
//   // API Configuration
//   const API_BASE_URL = "http://localhost:5000";
//   const location = useLocation();

//   // State Management
//   const [prompt, setPrompt] = useState("");
//   const [genre, setGenre] = useState("Fantasy");
//   const [tone, setTone] = useState("Adventurous");

//   // Check if coming from history with pre-filled data
//   useEffect(() => {
//     if (location.state) {
//       if (location.state.prompt) setPrompt(location.state.prompt);
//       if (location.state.genre) setGenre(location.state.genre);
//       if (location.state.tone) setTone(location.state.tone);
//     }
//   }, [location.state]);

//   // UI States
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [generatedStory, setGeneratedStory] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioUrl, setAudioUrl] = useState(null);
//   const [error, setError] = useState(null);
//   const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
//   const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
//   const [storyMetadata, setStoryMetadata] = useState(null);
//   const [voices, setVoices] = useState([]);
//   const [selectedVoice, setSelectedVoice] = useState("");
//   const [isSavingStory, setIsSavingStory] = useState(false);
//   // Audio reference
//   const audioRef = useRef(null);

//   // Options
//   const genres = ["Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror"];
//   const tones = ["Adventurous", "Melancholic", "Humorous", "Dark", "Inspiring"];

//   const savePromptToHistory = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       const response = await fetch(`${API_BASE_URL}/api/history/save`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           text: prompt.trim(),
//           genre,
//           tone,
//           storyGenerated: true,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         console.error("Failed to save prompt:", data.error);
//         return;
//       }

//       if (data.success) {
//         console.log("Prompt saved to history");

//         // 🔥 IMPORTANT: notify Navbar immediately
//         window.dispatchEvent(new Event("history-updated"));
//       }
//     } catch (err) {
//       console.error("Error saving prompt to history:", err);
//     }
//   };

//   // ---------------------------------------------------------
//   // Generate Story using Backend API
//   // ---------------------------------------------------------
//   const handleGenerate = async () => {
//     if (!prompt.trim()) return;

//     setIsGenerating(true);
//     setError(null);

//     try {
//       const token = localStorage.getItem("token");
//       const headers = {
//         "Content-Type": "application/json",
//       };

//       // Add authorization header if user is logged in
//       if (token) {
//         headers["Authorization"] = `Bearer ${token}`;
//       }

//       const response = await fetch(`${API_BASE_URL}/api/story/generate`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({
//           prompt: prompt.trim(),
//           genre,
//           tone,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to generate story");
//       }

//       if (data.success) {
//         setGeneratedStory(data.data.story);
//         setStoryMetadata(
//           data.data.metadata || {
//             genre,
//             tone,
//             originalPrompt: prompt,
//             generatedAt: new Date().toISOString(),
//           },
//         );

//         // Save prompt to history if user is logged in
//         if (token) {
//           await savePromptToHistory();
//         }
//       } else {
//         throw new Error(data.error || "Unknown error occurred");
//       }
//     } catch (err) {
//       console.error("Story generation error:", err);
//       setError(err.message);
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   // ---------------------------------------------------------
//   // Generate Audio from Story
//   // ---------------------------------------------------------
//   const generateAudio = async () => {
//     if (!generatedStory) return;

//     setIsGeneratingAudio(true);
//     setError(null);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/story/generate-audio`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           text: generatedStory,
//           voice: selectedVoice,
//           speed: 1.0,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to generate audio");
//       }

//       if (data.success && data.data.audio) {
//         // Convert base64 to blob and create URL
//         const audioBlob = base64ToBlob(data.data.audio, "audio/wav");
//         const url = URL.createObjectURL(audioBlob);
//         setAudioUrl(url);
//       } else {
//         throw new Error("No audio data received");
//       }
//     } catch (err) {
//       console.error("Audio generation error:", err);
//       setError(`Audio generation failed: ${err.message}`);
//     } finally {
//       setIsGeneratingAudio(false);
//     }
//   };

//   // ---------------------------------------------------------
//   // Helper: Convert base64 to Blob
//   // ---------------------------------------------------------
//   const base64ToBlob = (base64, mimeType) => {
//     const byteCharacters = atob(base64);
//     const byteNumbers = new Array(byteCharacters.length);

//     for (let i = 0; i < byteCharacters.length; i++) {
//       byteNumbers[i] = byteCharacters.charCodeAt(i);
//     }

//     const byteArray = new Uint8Array(byteNumbers);
//     return new Blob([byteArray], { type: mimeType });
//   };

//   // ---------------------------------------------------------
//   // Toggle Audio Playback
//   // ---------------------------------------------------------
//   const toggleAudio = () => {
//     if (!audioUrl) {
//       generateAudio();
//       return;
//     }

//     if (audioRef.current) {
//       if (isPlaying) {
//         audioRef.current.pause();
//       } else {
//         audioRef.current.play();
//       }
//       setIsPlaying(!isPlaying);
//     }
//   };

//   // ---------------------------------------------------------
//   // Save Story to Library
//   // ---------------------------------------------------------
//   const saveStory = async () => {
//     if (!generatedStory) return;

//     const token = localStorage.getItem("token");
//     if (!token) {
//       setError("Please login to save stories");
//       return;
//     }

//     setIsSavingStory(true);
//     setError(null);

//     try {
//       // Generate title from prompt (first 50 chars)
//       const title = prompt.substring(0, 50) || "Untitled Story";

//       const response = await fetch(`${API_BASE_URL}/api/stories/save`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           title,
//           content: generatedStory,
//           prompt: prompt.trim(),
//           genre,
//           tone,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to save story");
//       }

//       if (data.success) {
//         alert("Story saved successfully to your library!");
//       }
//     } catch (err) {
//       console.error("Save story error:", err);
//       setError(`Failed to save story: ${err.message}`);
//     } finally {
//       setIsSavingStory(false);
//     }
//   };

//   // ---------------------------------------------------------
//   // Download Story as Text
//   // ---------------------------------------------------------
//   const downloadStory = () => {
//     if (!generatedStory) return;

//     const blob = new Blob([generatedStory], { type: "text/plain" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `epistoria-story-${Date.now()}.txt`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   // ---------------------------------------------------------
//   // Download Story as PDF
//   // ---------------------------------------------------------
//   const downloadPDF = async () => {
//     if (!generatedStory) return;

//     setIsGeneratingPDF(true);
//     setError(null);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/story/generate-pdf`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           title: prompt.substring(0, 50) || "Untitled Story",
//           story: generatedStory,
//           metadata: storyMetadata || {
//             genre,
//             tone,
//             originalPrompt: prompt,
//             generatedAt: new Date().toISOString(),
//           },
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to generate PDF");
//       }

//       if (data.success && data.data.pdf) {
//         // Convert base64 to blob and download
//         const pdfBlob = base64ToBlob(data.data.pdf, "application/pdf");
//         const url = URL.createObjectURL(pdfBlob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = data.data.filename || `epistoria-story-${Date.now()}.pdf`;
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//       } else {
//         throw new Error("No PDF data received");
//       }
//     } catch (err) {
//       console.error("PDF generation error:", err);
//       setError(`PDF generation failed: ${err.message}`);
//     } finally {
//       setIsGeneratingPDF(false);
//     }
//   };

//   // ---------------------------------------------------------
//   // Download Audio
//   // ---------------------------------------------------------
//   const downloadAudio = () => {
//     if (!audioUrl) return;

//     const a = document.createElement("a");
//     a.href = audioUrl;
//     a.download = `epistoria-narration-${Date.now()}.wav`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//   };

//   // ---------------------------------------------------------
//   // Reset Generator
//   // ---------------------------------------------------------
//   const resetGenerator = () => {
//     setGeneratedStory(null);
//     setIsPlaying(false);
//     setAudioUrl(null);
//     setError(null);
//     setStoryMetadata(null);
//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.currentTime = 0;
//     }
//   };

//   // ---------------------------------------------------------
//   // Regenerate Story
//   // ---------------------------------------------------------
//   const regenerateStory = async () => {
//     setIsGenerating(true);
//     setError(null);

//     try {
//       const token = localStorage.getItem("token");
//       const headers = {
//         "Content-Type": "application/json",
//       };

//       if (token) {
//         headers["Authorization"] = `Bearer ${token}`;
//       }

//       const response = await fetch(`${API_BASE_URL}/api/story/regenerate`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({
//           prompt: prompt.trim(),
//           genre,
//           tone,
//           attempt: 2,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to regenerate story");
//       }

//       if (data.success) {
//         setGeneratedStory(data.data.story);
//         setStoryMetadata(
//           data.data.metadata || {
//             genre,
//             tone,
//             originalPrompt: prompt,
//             generatedAt: new Date().toISOString(),
//           },
//         );
//         setAudioUrl(null);
//         setIsPlaying(false);

//         // Save prompt to history if user is logged in
//         if (token) {
//           await savePromptToHistory();
//         }
//       }
//     } catch (err) {
//       console.error("Story regeneration error:", err);
//       setError(err.message);
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   // ---------------------------------------------------------
//   // Audio event listeners
//   // ---------------------------------------------------------
//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current.addEventListener("ended", () => setIsPlaying(false));
//       audioRef.current.addEventListener("pause", () => setIsPlaying(false));
//       audioRef.current.addEventListener("play", () => setIsPlaying(true));
//     }
//   }, [audioUrl]);

//   // ---------------------------------------------------------
//   // Cleanup
//   // ---------------------------------------------------------
//   useEffect(() => {
//     return () => {
//       if (audioUrl) {
//         URL.revokeObjectURL(audioUrl);
//       }
//     };
//   }, [audioUrl]);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12 px-4 md:px-8">
//       {/* Dynamic Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]"></div>
//       </div>

//       <div className="max-w-4xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-10">
//           <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
//             AI Story Studio
//           </h1>
//           <p className="text-slate-400 max-w-xl mx-auto">
//             Weave your imagination into reality. Select your parameters, type
//             your prompt, and let Epistoria do the rest.
//           </p>
//         </div>

//         {/* Error Display */}
//         {error && (
//           <div className="mb-6 bg-red-900/20 border border-red-500/50 rounded-2xl p-4 flex items-start gap-3">
//             <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
//             <div className="flex-1">
//               <p className="text-red-200 text-sm">{error}</p>
//             </div>
//             <button
//               onClick={() => setError(null)}
//               className="text-red-400 hover:text-red-300"
//             >
//               ×
//             </button>
//           </div>
//         )}

//         {/* Loading State */}
//         {isGenerating ? (
//           <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center shadow-2xl">
//             <div className="relative w-24 h-24 mx-auto mb-8">
//               <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
//               <div className="absolute inset-0 border-4 border-t-purple-500 border-r-blue-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
//               <Wand2 className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
//             </div>
//             <h3 className="text-2xl font-bold text-white mb-2">
//               Weaving your tale...
//             </h3>
//             <p className="text-slate-400">
//               Our AI is crafting the plot, characters, and world.
//             </p>
//           </div>
//         ) : !generatedStory ? (
//           // Input Form
//           <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl transition-all">
//             {/* Options */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
//                   <Settings2 size={16} /> Genre
//                 </label>
//                 <div className="flex flex-wrap gap-2">
//                   {genres.map((g) => (
//                     <button
//                       key={g}
//                       onClick={() => setGenre(g)}
//                       className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
//                         genre === g
//                           ? "bg-purple-600 border-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]"
//                           : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/30"
//                       }`}
//                     >
//                       {g}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
//                   <Volume2 size={16} /> Tone
//                 </label>
//                 <select
//                   value={tone}
//                   onChange={(e) => setTone(e.target.value)}
//                   className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
//                 >
//                   {tones.map((t) => (
//                     <option key={t} value={t}>
//                       {t}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Voice Selection */}
//             {voices.length > 0 && (
//               <div className="mb-6">
//                 <label className="text-sm font-medium text-slate-300 flex items-center gap-2 mb-2">
//                   <Volume2 size={16} /> Narrator Voice (for audio)
//                 </label>
//                 <select
//                   value={selectedVoice}
//                   onChange={(e) => setSelectedVoice(e.target.value)}
//                   className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
//                 >
//                   {voices.map((v) => (
//                     <option key={v.id} value={v.id}>
//                       {v.name} ({v.gender}, {v.style})
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}

//             {/* Prompt */}
//             <div className="space-y-3 mb-8">
//               <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
//                 <MessageSquare size={16} /> Enter Your Thought
//               </label>
//               <textarea
//                 value={prompt}
//                 onChange={(e) => setPrompt(e.target.value)}
//                 placeholder="E.g., A robot who discovers it loves gardening in a post-apocalyptic city..."
//                 className="w-full h-40 bg-slate-950 border border-white/10 rounded-xl p-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none resize-none leading-relaxed"
//               />
//             </div>

//             {/* Submit */}
//             <div className="flex justify-end">
//               <button
//                 onClick={handleGenerate}
//                 disabled={!prompt.trim()}
//                 className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all transform ${
//                   prompt.trim()
//                     ? "bg-gradient-to-r from-purple-600 to-slate-900 text-white shadow-lg hover:scale-105 hover:shadow-purple-500/25"
//                     : "bg-slate-800 text-slate-500 cursor-not-allowed"
//                 }`}
//               >
//                 <Sparkles className="w-5 h-5" />
//                 Generate Story
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Story Result
//           <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
//             {/* Toolbar */}
//             <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-950/30">
//               <button
//                 onClick={resetGenerator}
//                 className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
//               >
//                 <ArrowLeft size={16} /> Back to Edit
//               </button>

//               <div className="flex gap-2">
//                 <button
//                   onClick={downloadStory}
//                   className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Download as Text"
//                 >
//                   <Download size={18} />
//                 </button>
//                 <button
//                   onClick={downloadPDF}
//                   disabled={isGeneratingPDF}
//                   className={`p-2 hover:bg-white/5 rounded-lg transition-colors ${
//                     isGeneratingPDF
//                       ? "text-slate-600 cursor-wait"
//                       : "text-slate-400 hover:text-white"
//                   }`}
//                   title="Download as PDF"
//                 >
//                   {isGeneratingPDF ? (
//                     <RefreshCw size={18} className="animate-spin" />
//                   ) : (
//                     <Download size={18} />
//                   )}
//                 </button>
//                 {audioUrl && (
//                   <button
//                     onClick={downloadAudio}
//                     className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
//                     title="Download Audio"
//                   >
//                     <Volume2 size={18} />
//                   </button>
//                 )}

//                 <button
//                   onClick={saveStory}
//                   disabled={isSavingStory}
//                   className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Save Story"
//                 >
//                   {isSavingStory ? (
//                     <RefreshCw className="animate-spin" size={18} />
//                   ) : (
//                     <Bookmark size={18} />
//                   )}
//                 </button>

//                 <button
//                   className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Share Story"
//                 >
//                   <Share2 size={18} />
//                 </button>
//               </div>
//             </div>

//             {/* Story Content */}
//             <div className="p-8 md:p-10">
//               <div className="prose prose-invert prose-lg max-w-none">
//                 <h2 className="text-2xl font-bold mb-6 text-white">
//                   {prompt.substring(0, 50)}
//                   {prompt.length > 50 ? "..." : ""}
//                 </h2>
//                 <div className="text-slate-300 leading-8 whitespace-pre-wrap">
//                   {generatedStory}
//                 </div>
//               </div>
//             </div>

//             {/* Audio Player */}
//             <div className="bg-slate-950/80 border-t border-white/5 p-4 md:p-6 flex items-center gap-6">
//               <button
//                 onClick={toggleAudio}
//                 disabled={isGeneratingAudio}
//                 className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
//                   isGeneratingAudio
//                     ? "bg-slate-700 text-slate-400 cursor-wait"
//                     : isPlaying
//                       ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
//                       : "bg-purple-500 text-white hover:bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
//                 }`}
//               >
//                 {isGeneratingAudio ? (
//                   <RefreshCw className="animate-spin" />
//                 ) : isPlaying ? (
//                   <Pause className="fill-current" />
//                 ) : (
//                   <Play className="fill-current ml-1" />
//                 )}
//               </button>

//               <div className="flex-1">
//                 <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium">
//                   <span>
//                     {isGeneratingAudio
//                       ? "Generating narration..."
//                       : isPlaying
//                         ? "Playing Narration..."
//                         : audioUrl
//                           ? "Ready to play"
//                           : "Click play to generate audio"}
//                   </span>
//                 </div>
//                 <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
//                   <div
//                     className={`h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all ${
//                       isPlaying ? "w-1/2" : "w-0"
//                     }`}
//                   ></div>
//                 </div>
//               </div>

//               <div className="hidden md:flex gap-2">
//                 <button
//                   onClick={regenerateStory}
//                   className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-colors"
//                 >
//                   <RefreshCw size={14} /> Regenerate
//                 </button>
//               </div>
//             </div>

//             {/* Hidden Audio Element */}
//             {audioUrl && <audio ref={audioRef} src={audioUrl} />}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StoryGenerator;
//new

import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  MessageSquare,
  Wand2,
  RefreshCw,
  Play,
  Pause,
  Download,
  Share2,
  ArrowLeft,
  Settings2,
  Volume2,
  AlertCircle,
  Bookmark,
  Music,
  CheckCircle,
  Mic,
  MicOff,
} from "lucide-react";
import VariableProximity from "../Components/VariableProximity";

const StoryGenerator = () => {
  // API Configuration
  const API_BASE_URL = "http://localhost:5000";
  const location = useLocation();

  // State Management
  const [prompt, setPrompt] = useState("");
  const [genre, setGenre] = useState("Fantasy");
  const [tone, setTone] = useState("Adventurous");

  // Check if coming from history with pre-filled data
  useEffect(() => {
    if (location.state) {
      if (location.state.prompt) setPrompt(location.state.prompt);
      if (location.state.genre) setGenre(location.state.genre);
      if (location.state.tone) setTone(location.state.tone);
    }
  }, [location.state]);

  // UI States
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [error, setError] = useState(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [storyMetadata, setStoryMetadata] = useState(null);
  const [isSavingStory, setIsSavingStory] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [currentVoice, setCurrentVoice] = useState({
    voice: "af_bella",
    speed: 1.0,
    stability: 0.5,
  });
  //speech to text for prompt
  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [speechBaseText, setSpeechBaseText] = useState("");

  // Audio reference
  const audioRef = useRef(null);

  // Options
  const genres = ["Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror"];
  const tones = ["Adventurous", "Melancholic", "Humorous", "Dark", "Inspiring"];

  const formatText = (text) => {
    if (!text) return null;

    const parts = text.split(/\*(.*?)\*/g);

    return parts.map((part, index) =>
      index % 2 === 1 ? (
        <strong key={index} className="font-semibold text-white">
          {part}
        </strong>
      ) : (
        <span key={index}>{part}</span>
      ),
    );
  };

  const cleanTextForKokoroTTS = (text) => {
    if (!text) return "";

    return (
      text
        // bold / emphasis
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/\*(.*?)\*/g, "$1")
        .replace(/_(.*?)_/g, "$1")

        // inline code
        .replace(/`(.*?)`/g, "$1")

        // extra cleanup
        .replace(/\s+/g, " ")
        .trim()
    );
  };

  // Voice name mapping
  const VOICE_NAMES = {
    af_bella: "Bella",
    af_sarah: "Sarah",
    am_adam: "Adam",
    am_michael: "Michael",
    bf_emma: "Emma",
    af_nicole: "Nicole",
    bm_george: "George",
    bm_lewis: "Lewis",
  };

  // Check for browser support on mount speech to text
  const isSpeechSupported =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  // const handleVoiceInput = () => {
  //   const SpeechRecognition =
  //     window.SpeechRecognition || window.webkitSpeechRecognition;

  //   if (!SpeechRecognition) {
  //     setError("Voice input is not supported in this browser.");
  //     return;
  //   }

  //   const recognition = new SpeechRecognition();
  //   recognition.continuous = true;
  //   recognition.interimResults = true;
  //   recognition.lang = "en-US";

  //   if (isListening) {
  //     setIsListening(false);
  //     window.SpeechRecognitionInstance?.stop(); // Stop if already running
  //   } else {
  //     setIsListening(true);

  //     recognition.onstart = () => {
  //       setIsListening(true);
  //     };

  //     recognition.onresult = (event) => {
  //       const transcript = Array.from(event.results)
  //         .map((result) => result[0])
  //         .map((result) => result.transcript)
  //         .join("");

  //       // Updates prompt in real-time.
  //       // Note: You might want to append to existing text rather than replace depending on preference
  //       // simple replacement logic:
  //       // setPrompt(transcript);

  //       // Better logic (Appends if continuous):
  //       // Ideally, handle via a ref or specific logic to avoid overwriting typed text,
  //       // but for simple use case:
  //       setPrompt((prev) => {
  //         // Logic to append only new results would go here,
  //         // but strictly setting transcript works for single sessions
  //         return transcript;
  //       });
  //     };

  //     recognition.onerror = (event) => {
  //       console.error("Speech recognition error", event.error);
  //       setIsListening(false);
  //     };

  //     recognition.onend = () => {
  //       setIsListening(false);
  //     };

  //     recognition.start();
  //     // Store instance to stop it later
  //     window.speechRecognitionInstance = recognition;
  //   }
  // };

  // Load voice settings on component mount
  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser.");
      return;
    }

    // Stop if already listening
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setSpeechBaseText(prompt); // Preserve typed text
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += text + " ";
        } else {
          interimTranscript += text;
        }
      }

      setPrompt(`${speechBaseText} ${finalTranscript}${interimTranscript}`);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  useEffect(() => {
    const loadVoiceSettings = () => {
      try {
        const saved = localStorage.getItem("voice_settings");
        if (saved) {
          const parsed = JSON.parse(saved);
          setCurrentVoice({
            voice: parsed.voice || "af_bella",
            speed: parsed.settings?.speed || 1.0,
            stability: parsed.settings?.stability || 0.5,
          });
          console.log("Loaded voice settings:", parsed);
        } else {
          // Set defaults if no saved settings
          const defaultSettings = {
            voice: "af_bella",
            settings: { speed: 1.0, stability: 0.5 },
          };
          localStorage.setItem(
            "voice_settings",
            JSON.stringify(defaultSettings),
          );
          setCurrentVoice({
            voice: "af_bella",
            speed: 1.0,
            stability: 0.5,
          });
        }
      } catch (error) {
        console.error("Error loading voice settings:", error);
      }
    };

    loadVoiceSettings();

    // Listen for voice settings updates from Voicesettings component
    const handleVoiceSettingsUpdate = (event) => {
      const newSettings = event.detail;
      setCurrentVoice({
        voice: newSettings.voice,
        speed: newSettings.settings.speed,
        stability: newSettings.settings.stability,
      });
      console.log("Voice settings updated:", newSettings);

      // Show success message
      alert(
        `Voice settings updated to ${VOICE_NAMES[newSettings.voice] || newSettings.voice}`,
      );
    };

    window.addEventListener("voiceSettingsUpdated", handleVoiceSettingsUpdate);

    return () => {
      window.removeEventListener(
        "voiceSettingsUpdated",
        handleVoiceSettingsUpdate,
      );
    };
  }, []);

  const savePromptToHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch(`${API_BASE_URL}/api/history/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: prompt.trim(),
          genre,
          tone,
          storyGenerated: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Failed to save prompt:", data.error);
        return;
      }

      if (data.success) {
        console.log("Prompt saved to history");

        // 🔥 IMPORTANT: notify Navbar immediately
        window.dispatchEvent(new Event("history-updated"));
      }
    } catch (err) {
      console.error("Error saving prompt to history:", err);
    }
  };

  // ---------------------------------------------------------
  // Generate Story using Backend API
  // ---------------------------------------------------------
  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
      };

      // Add authorization header if user is logged in
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}/api/story/generate`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          prompt: prompt.trim(),
          genre,
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate story");
      }

      if (data.success) {
        setGeneratedStory(data.data.story);
        setStoryMetadata(
          data.data.metadata || {
            genre,
            tone,
            originalPrompt: prompt,
            generatedAt: new Date().toISOString(),
          },
        );

        // Save prompt to history if user is logged in
        if (token) {
          await savePromptToHistory();
        }
      } else {
        throw new Error(data.error || "Unknown error occurred");
      }
    } catch (err) {
      console.error("Story generation error:", err);
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // ---------------------------------------------------------
  // Generate Audio from Story using saved voice settings
  // ---------------------------------------------------------
  const ttsText = cleanTextForKokoroTTS(generatedStory);
  const generateAudio = async () => {
    if (!generatedStory) return;

    setIsGeneratingAudio(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/story/generate-audio`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: ttsText,
          voice: currentVoice.voice, // Use saved voice
          speed: currentVoice.speed, // Use saved speed
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate audio");
      }

      if (data.success && data.data.audio) {
        // Convert base64 to blob and create URL
        const audioBlob = base64ToBlob(data.data.audio, "audio/wav");
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      } else {
        throw new Error("No audio data received");
      }
    } catch (err) {
      console.error("Audio generation error:", err);
      setError(`Audio generation failed: ${err.message}`);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  // ---------------------------------------------------------
  // Helper: Convert base64 to Blob
  // ---------------------------------------------------------
  const base64ToBlob = (base64, mimeType) => {
    try {
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      return new Blob([byteArray], { type: mimeType });
    } catch (err) {
      console.error("Error converting base64 to blob:", err);
      throw new Error("Invalid audio data");
    }
  };

  // ---------------------------------------------------------
  // Toggle Audio Playback
  // ---------------------------------------------------------
  const toggleAudio = () => {
    if (!audioUrl) {
      generateAudio();
      return;
    }

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // ---------------------------------------------------------
  // Save Story to Library
  // ---------------------------------------------------------
  const saveStory = async () => {
    if (!generatedStory) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login to save stories");
      return;
    }

    setIsSavingStory(true);
    setError(null);

    try {
      // Generate title from prompt (first 50 chars)
      const title = prompt.substring(0, 50) || "Untitled Story";

      const response = await fetch(`${API_BASE_URL}/api/stories/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          content: generatedStory,
          prompt: prompt.trim(),
          genre,
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save story");
      }

      if (data.success) {
        setSaveSuccess(true);
        // Auto-hide success toast after 3 seconds
        setTimeout(() => {
          setSaveSuccess(false);
        }, 3000);
      }
    } catch (err) {
      console.error("Save story error:", err);
      setError(`Failed to save story: ${err.message}`);
    } finally {
      setIsSavingStory(false);
    }
  };

  // ---------------------------------------------------------
  // Download Story as Text
  // ---------------------------------------------------------
  const downloadStory = () => {
    if (!generatedStory) return;

    const blob = new Blob([generatedStory], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `epistoria-story-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ---------------------------------------------------------
  // Download Story as PDF
  // ---------------------------------------------------------
  const downloadPDF = async () => {
    if (!generatedStory) return;

    setIsGeneratingPDF(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/story/generate-pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: prompt.substring(0, 50) || "Untitled Story",
          story: generatedStory,
          metadata: storyMetadata || {
            genre,
            tone,
            originalPrompt: prompt,
            generatedAt: new Date().toISOString(),
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate PDF");
      }

      if (data.success && data.data.pdf) {
        // Convert base64 to blob and download
        const pdfBlob = base64ToBlob(data.data.pdf, "application/pdf");
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = data.data.filename || `epistoria-story-${Date.now()}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        throw new Error("No PDF data received");
      }
    } catch (err) {
      console.error("PDF generation error:", err);
      setError(`PDF generation failed: ${err.message}`);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // ---------------------------------------------------------
  // Download Audio
  // ---------------------------------------------------------
  const downloadAudio = () => {
    if (!audioUrl) return;

    const a = document.createElement("a");
    a.href = audioUrl;
    a.download = `epistoria-narration-${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // ---------------------------------------------------------
  // Reset Generator
  // ---------------------------------------------------------
  const resetGenerator = () => {
    setGeneratedStory(null);
    setIsPlaying(false);
    setAudioUrl(null);
    setError(null);
    setStoryMetadata(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // ---------------------------------------------------------
  // Regenerate Story
  // ---------------------------------------------------------
  const regenerateStory = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}/api/story/regenerate`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          prompt: prompt.trim(),
          genre,
          tone,
          attempt: 2,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to regenerate story");
      }

      if (data.success) {
        setGeneratedStory(data.data.story);
        setStoryMetadata(
          data.data.metadata || {
            genre,
            tone,
            originalPrompt: prompt,
            generatedAt: new Date().toISOString(),
          },
        );
        setAudioUrl(null);
        setIsPlaying(false);

        // Save prompt to history if user is logged in
        if (token) {
          await savePromptToHistory();
        }
      }
    } catch (err) {
      console.error("Story regeneration error:", err);
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // ---------------------------------------------------------
  // Audio event listeners
  // ---------------------------------------------------------
  useEffect(() => {
    const currentAudio = audioRef.current;

    if (currentAudio) {
      const handleEnded = () => setIsPlaying(false);
      const handlePause = () => setIsPlaying(false);
      const handlePlay = () => setIsPlaying(true);

      currentAudio.addEventListener("ended", handleEnded);
      currentAudio.addEventListener("pause", handlePause);
      currentAudio.addEventListener("play", handlePlay);

      return () => {
        if (currentAudio) {
          currentAudio.removeEventListener("ended", handleEnded);
          currentAudio.removeEventListener("pause", handlePause);
          currentAudio.removeEventListener("play", handlePlay);
        }
      };
    }
  }, [audioUrl]);

  // ---------------------------------------------------------
  // Cleanup
  // ---------------------------------------------------------
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  // ---------------------------------------------------------
  // Voice Indicator Component
  // ---------------------------------------------------------
  const VoiceIndicator = () => (
    <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-900/30 px-3 py-2 rounded-lg border border-white/5">
      <Music size={14} className="text-purple-400" />
      <span>Narrator: </span>
      <span className="text-slate-300 font-medium">
        {VOICE_NAMES[currentVoice.voice] || currentVoice.voice}
      </span>
      <span className="text-slate-500">•</span>
      <span>Speed: {currentVoice.speed.toFixed(1)}x</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-20 pb-12 px-4 md:px-8">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          {/* <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
            <VariableProximity
              label="AI Story Studio"
              fromFontVariationSettings="'wght' 400"
              toFontVariationSettings="'wght' 700"
            />
          </h1> */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AI Story Studio
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Weave your imagination into reality. Select your parameters, type
            your prompt, and let Epistoria do the rest.
          </p>
        </div>

        {/* Voice Settings Indicator */}
        <div className="flex justify-center mb-6">
          <VoiceIndicator />
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-900/20 border border-red-500/50 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300"
            >
              ✕
            </button>
          </div>
        )}

        {/* Success Toast */}
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 bg-green-500/10 border border-green-500/20 text-green-400 py-3 px-4 rounded-xl flex items-center gap-3 shadow-lg shadow-green-500/10"
          >
            <CheckCircle className="w-5 h-5" />
            <div>
              <p className="font-medium">Story saved successfully!</p>
              <p className="text-xs text-green-300/80 mt-1">
                Your story has been added to your library
              </p>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isGenerating ? (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center shadow-2xl">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-purple-500 border-r-blue-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
              <Wand2 className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Weaving your tale...
            </h3>
            <p className="text-slate-400">
              Our AI is crafting the plot, characters, and world.
            </p>
          </div>
        ) : !generatedStory ? (
          // Input Form
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl transition-all">
            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Settings2 size={16} /> Genre
                </label>
                <div className="flex flex-wrap gap-2">
                  {genres.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenre(g)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        genre === g
                          ? "bg-purple-600 border-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]"
                          : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/30"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Volume2 size={16} /> Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  {tones.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Prompt */}
            {/* <div className="space-y-3 mb-8">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <MessageSquare size={16} /> Enter Your Thought
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., A robot who discovers it loves gardening in a post-apocalyptic city..."
                className="w-full h-40 bg-slate-950 border border-white/10 rounded-xl p-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none resize-none leading-relaxed"
              />
            </div> */}
            {/* Prompt Section with Voice Input */}
            <div className="space-y-3 mb-8">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <MessageSquare size={16} /> Enter Your Thought
                </label>

                {/* Voice Status Indicator (Optional text) */}
                {isListening && (
                  <span className="text-xs text-purple-400 font-medium animate-pulse flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Listening...
                  </span>
                )}
              </div>

              <div className="relative group">
                <textarea
                  disabled={isListening}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g., A robot who discovers it loves gardening in a post-apocalyptic city..."
                  className={`w-full h-40 bg-slate-950 border rounded-xl p-4 pr-12 text-white placeholder:text-slate-600 outline-none resize-none leading-relaxed transition-all duration-300
                    ${
                      isListening
                        ? "border-purple-500/50 shadow-[0_0_20px_rgba(147,51,234,0.15)] ring-1 ring-purple-500/20"
                        : "border-white/10 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500"
                    }
                  `}
                />

                {/* Themed Mic Button */}
                {isSpeechSupported && (
                  <button
                    onClick={handleVoiceInput}
                    className={`absolute bottom-3 right-3 p-2.5 rounded-xl transition-all duration-300 backdrop-blur-md border border-white/5
                      ${
                        isListening
                          ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)] animate-pulse scale-110"
                          : "bg-slate-800/50 text-slate-400 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30"
                      }
                    `}
                    title={
                      isListening
                        ? "Listening... click to stop"
                        : "Speak your story idea"
                    }
                  >
                    {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                  </button>
                )}
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all transform ${
                  prompt.trim()
                    ? "bg-gradient-to-r from-purple-600 to-slate-900 text-white shadow-lg hover:scale-105 hover:shadow-purple-500/25"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }`}
              >
                <Sparkles className="w-5 h-5" />
                Generate Story
              </button>
            </div>
          </div>
        ) : (
          // Story Result
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-950/30">
              <button
                onClick={resetGenerator}
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft size={16} /> Back to Edit
              </button>

              <div className="flex gap-2">
                <button
                  onClick={downloadStory}
                  className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Download as Text"
                >
                  <Download size={18} />
                </button>
                <button
                  onClick={downloadPDF}
                  disabled={isGeneratingPDF}
                  className={`p-2 hover:bg-white/5 rounded-lg transition-colors ${
                    isGeneratingPDF
                      ? "text-slate-600 cursor-wait"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Download as PDF"
                >
                  {isGeneratingPDF ? (
                    <RefreshCw size={18} className="animate-spin" />
                  ) : (
                    <Download size={18} />
                  )}
                </button>
                {audioUrl && (
                  <button
                    onClick={downloadAudio}
                    className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
                    title="Download Audio"
                  >
                    <Volume2 size={18} />
                  </button>
                )}

                <button
                  onClick={saveStory}
                  disabled={isSavingStory}
                  className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Save Story"
                >
                  {isSavingStory ? (
                    <RefreshCw className="animate-spin" size={18} />
                  ) : (
                    <Bookmark size={18} />
                  )}
                </button>

                <button
                  className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Share Story"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Story Content */}
            {/* <div className="p-8 md:p-10">
              <div className="prose prose-invert prose-lg max-w-none">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {prompt.substring(0, 50)}
                    {prompt.length > 50 ? "..." : ""}
                  </h2>
                  <div className="text-sm text-slate-400 flex items-center gap-2">
                    <Music size={14} />
                    <span>Narrated by: </span>
                    <span className="font-medium text-slate-300">
                      {VOICE_NAMES[currentVoice.voice] || currentVoice.voice}
                    </span>
                  </div>
                </div>
                <div className="text-slate-300 leading-8 whitespace-pre-wrap">
                  {generatedStory}
                </div>
              </div>
            </div> */}

            {/* Story Content */}
            <div className="p-8 md:p-10">
              <div className="prose prose-invert prose-lg max-w-none">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                    {prompt.substring(0, 50)}
                    {prompt.length > 50 ? "..." : ""}
                  </h2>
                </div>

                {/* Story Body */}
                <div
                  className="
        font-story
        text-slate-300
        text-lg
        leading-9
        tracking-wide
        whitespace-pre-wrap
      "
                >
                  {formatText(generatedStory)}
                </div>
              </div>
            </div>

            {/* Audio Player */}
            <div className="bg-slate-950/80 border-t border-white/5 p-4 md:p-6 flex items-center gap-6">
              <button
                onClick={toggleAudio}
                disabled={isGeneratingAudio}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isGeneratingAudio
                    ? "bg-slate-700 text-slate-400 cursor-wait"
                    : isPlaying
                      ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                      : "bg-purple-500 text-white hover:bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                }`}
              >
                {isGeneratingAudio ? (
                  <RefreshCw className="animate-spin" />
                ) : isPlaying ? (
                  <Pause className="fill-current" />
                ) : (
                  <Play className="fill-current ml-1" />
                )}
              </button>

              <div className="flex-1">
                <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium">
                  <span>
                    {isGeneratingAudio
                      ? `Generating narration with ${VOICE_NAMES[currentVoice.voice] || currentVoice.voice}...`
                      : isPlaying
                        ? `Playing Narration with ${VOICE_NAMES[currentVoice.voice] || currentVoice.voice}...`
                        : audioUrl
                          ? `Ready to play with ${VOICE_NAMES[currentVoice.voice] || currentVoice.voice}`
                          : `Click play to generate audio with ${VOICE_NAMES[currentVoice.voice] || currentVoice.voice}`}
                  </span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all ${
                      isPlaying ? "w-1/2" : "w-0"
                    }`}
                  ></div>
                </div>
              </div>

              <div className="hidden md:flex gap-2">
                <button
                  onClick={regenerateStory}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-colors"
                >
                  <RefreshCw size={14} /> Regenerate
                </button>
              </div>
            </div>

            {/* Hidden Audio Element */}
            {audioUrl && <audio ref={audioRef} src={audioUrl} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryGenerator;
