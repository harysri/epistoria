// import React, { useState, useEffect, useRef } from "react";
// import {
//   Play,
//   Pause,
//   Check,
//   Volume2,
//   Mic2,
//   Save,
//   RotateCcw,
//   Zap,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const AVAILABLE_VOICES = [
//   "af_bella",
//   "af_sarah",
//   "am_adam",
//   "am_michael",
//   "bf_emma",
//   "af_nicole",
//   "bm_george",
//   "bm_lewis",
// ];

// // Helper to parse codes into readable UI
// const parseVoiceId = (id) => {
//   const [accentCode, name] = id.split("_");
//   let region = "Unknown";
//   let gender = "Unknown";

//   if (accentCode.startsWith("a")) region = "American";
//   if (accentCode.startsWith("b")) region = "British";
//   if (accentCode.endsWith("f")) gender = "Female";
//   if (accentCode.endsWith("m")) gender = "Male";

//   return {
//     name: name.charAt(0).toUpperCase() + name.slice(1),
//     region,
//     gender,
//     id,
//   };
// };

// const Voicesettings = () => {
//   // State
//   const [selectedVoice, setSelectedVoice] = useState("af_bella");
//   const [previewingVoice, setPreviewingVoice] = useState(null);
//   const [settings, setSettings] = useState({ speed: 1.0, stability: 0.5 });
//   const [isSaving, setIsSaving] = useState(false);

//   // Audio Mock Ref (To handle stop logic)
//   const audioTimeoutRef = useRef(null);

//   // Simulate Fetching Saved Preferences
//   useEffect(() => {
//     const saved = localStorage.getItem("voice_settings");
//     if (saved) {
//       const parsed = JSON.parse(saved);
//       setSelectedVoice(parsed.voice || "af_bella");
//       setSettings(parsed.settings || { speed: 1.0, stability: 0.5 });
//     }
//   }, []);

//   const handlePreview = (voiceId) => {
//     if (previewingVoice === voiceId) {
//       // Stop preview
//       setPreviewingVoice(null);
//       clearTimeout(audioTimeoutRef.current);
//     } else {
//       // Start preview (Simulated)
//       setPreviewingVoice(voiceId);

//       // NOTE: In a real app, you would trigger your audio element here.
//       // const audio = new Audio(`/api/preview/${voiceId}`);
//       // audio.play();

//       // Simulate audio duration for 3 seconds
//       clearTimeout(audioTimeoutRef.current);
//       audioTimeoutRef.current = setTimeout(() => {
//         setPreviewingVoice(null);
//       }, 3000);
//     }
//   };

//   const handleSave = () => {
//     setIsSaving(true);
//     // Simulate API call
//     setTimeout(() => {
//       localStorage.setItem(
//         "voice_settings",
//         JSON.stringify({ voice: selectedVoice, settings }),
//       );
//       toast.success("Voice settings updated", {
//         style: {
//           background: "#1e293b",
//           color: "#fff",
//           border: "1px solid rgba(255,255,255,0.1)",
//         },
//         iconTheme: { primary: "#9333ea", secondary: "#fff" },
//       });
//       setIsSaving(false);
//     }, 800);
//   };

//   const parsedVoices = AVAILABLE_VOICES.map(parseVoiceId);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
//       {/* Background Ambience */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px]"></div>
//         <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-900/10 rounded-full blur-[100px]"></div>
//       </div>

//       <div className="max-w-5xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="mb-10">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-2">
//             Narration Voice
//           </h1>
//           <p className="text-slate-400">
//             Choose the AI persona that will bring your stories to life.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main List Column */}
//           <div className="lg:col-span-2 space-y-4">
//             <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
//               <Mic2 size={20} className="text-purple-400" /> Available Voices
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {parsedVoices.map((voice) => {
//                 const isSelected = selectedVoice === voice.id;
//                 const isPreviewing = previewingVoice === voice.id;

//                 return (
//                   <div
//                     key={voice.id}
//                     onClick={() => setSelectedVoice(voice.id)}
//                     className={`relative group p-4 rounded-xl border transition-all cursor-pointer overflow-hidden ${
//                       isSelected
//                         ? "bg-purple-900/20 border-purple-500 shadow-lg shadow-purple-900/20"
//                         : "bg-slate-900/40 border-white/5 hover:bg-slate-800/60 hover:border-white/10"
//                     }`}
//                   >
//                     {/* Active Wave Animation Background (Subtle) */}
//                     {isPreviewing && (
//                       <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
//                         <div className="flex gap-1 h-full items-center justify-center w-full">
//                           {[...Array(10)].map((_, i) => (
//                             <div
//                               key={i}
//                               className="w-4 bg-purple-500 animate-pulse"
//                               style={{
//                                 height: `${Math.random() * 100}%`,
//                                 animationDuration: "0.5s",
//                               }}
//                             ></div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     <div className="flex justify-between items-start relative z-10">
//                       <div className="flex items-center gap-3">
//                         <div
//                           className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
//                             isSelected
//                               ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white"
//                               : "bg-slate-800 text-slate-400 group-hover:bg-slate-700"
//                           }`}
//                         >
//                           {voice.name.charAt(0)}
//                         </div>
//                         <div>
//                           <h3
//                             className={`font-medium ${isSelected ? "text-white" : "text-slate-300"}`}
//                           >
//                             {voice.name}
//                           </h3>
//                           <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
//                             <span className="uppercase tracking-wider">
//                               {voice.region}
//                             </span>
//                             <span className="w-1 h-1 rounded-full bg-slate-600"></span>
//                             <span>{voice.gender}</span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex items-center gap-2">
//                         {/* Preview Button */}
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handlePreview(voice.id);
//                           }}
//                           className={`p-2 rounded-full transition-colors ${
//                             isPreviewing
//                               ? "bg-white text-slate-900"
//                               : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
//                           }`}
//                         >
//                           {isPreviewing ? (
//                             <Pause size={16} fill="currentColor" />
//                           ) : (
//                             <Play size={16} fill="currentColor" />
//                           )}
//                         </button>

//                         {/* Selection Checkmark */}
//                         <div
//                           className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
//                             isSelected
//                               ? "bg-purple-500 border-purple-500 text-white"
//                               : "border-slate-600 text-transparent"
//                           }`}
//                         >
//                           <Check size={14} strokeWidth={3} />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Settings Sidebar Column */}
//           <div className="space-y-6">
//             <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sticky top-24">
//               <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
//                 <Volume2 size={20} className="text-purple-400" /> Fine Tuning
//               </h2>

//               {/* Speed Slider */}
//               <div className="mb-6">
//                 <div className="flex justify-between text-sm mb-2">
//                   <span className="text-slate-400">Narration Speed</span>
//                   <span className="text-white font-mono">
//                     {settings.speed}x
//                   </span>
//                 </div>
//                 <input
//                   type="range"
//                   min="0.5"
//                   max="2.0"
//                   step="0.1"
//                   value={settings.speed}
//                   onChange={(e) =>
//                     setSettings({
//                       ...settings,
//                       speed: parseFloat(e.target.value),
//                     })
//                   }
//                   className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
//                 />
//                 <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium uppercase tracking-wider">
//                   <span>Slow</span>
//                   <span>Fast</span>
//                 </div>
//               </div>

//               {/* Stability Slider */}
//               <div className="mb-8">
//                 <div className="flex justify-between text-sm mb-2">
//                   <span className="text-slate-400">Voice Stability</span>
//                   <span className="text-white font-mono">
//                     {Math.round(settings.stability * 100)}%
//                   </span>
//                 </div>
//                 <input
//                   type="range"
//                   min="0.1"
//                   max="1.0"
//                   step="0.1"
//                   value={settings.stability}
//                   onChange={(e) =>
//                     setSettings({
//                       ...settings,
//                       stability: parseFloat(e.target.value),
//                     })
//                   }
//                   className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
//                 />
//                 <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium uppercase tracking-wider">
//                   <span>Variable</span>
//                   <span>Monotone</span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="space-y-3">
//                 <button
//                   onClick={handleSave}
//                   disabled={isSaving}
//                   className="w-full py-3 bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isSaving ? (
//                     <RotateCcw className="animate-spin" size={18} />
//                   ) : (
//                     <Save size={18} />
//                   )}
//                   {isSaving ? "Saving..." : "Save Preferences"}
//                 </button>

//                 <button
//                   onClick={() => setSettings({ speed: 1.0, stability: 0.5 })}
//                   className="w-full py-3 bg-transparent border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white rounded-xl font-medium transition-all text-sm"
//                 >
//                   Reset Defaults
//                 </button>
//               </div>

//               <div className="mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
//                 <div className="flex items-start gap-3">
//                   <Zap
//                     size={16}
//                     className="text-purple-400 mt-0.5 flex-shrink-0"
//                   />
//                   <p className="text-xs text-purple-200/80 leading-relaxed">
//                     Pro tip: Lower stability (30-40%) produces more emotional
//                     and varied performances for fiction stories.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Voicesettings;

// Voicesettings.jsx - Updated to include audio preview functionality
// import React, { useState, useEffect, useRef } from "react";
// import {
//   Play,
//   Pause,
//   Check,
//   Volume2,
//   Mic2,
//   Save,
//   RotateCcw,
//   Zap,
//   Music,
// } from "lucide-react";
// import toast from "react-hot-toast";

// // Available voices with descriptions
// const VOICE_DETAILS = {
//   af_bella: {
//     name: "Bella",
//     region: "American",
//     gender: "Female",
//     description: "Warm and expressive voice, perfect for storytelling",
//     style: "American Female - Bella",
//   },
//   af_sarah: {
//     name: "Sarah",
//     region: "American",
//     gender: "Female",
//     description: "Clear and articulate, great for narration",
//     style: "American Female - Sarah",
//   },
//   am_adam: {
//     name: "Adam",
//     region: "American",
//     gender: "Male",
//     description: "Strong and confident, ideal for adventure stories",
//     style: "American Male - Adam",
//   },
//   am_michael: {
//     name: "Michael",
//     region: "American",
//     gender: "Male",
//     description: "Smooth and calming voice",
//     style: "American Male - Michael",
//   },
//   bf_emma: {
//     name: "Emma",
//     region: "British",
//     gender: "Female",
//     description: "Elegant British accent, perfect for classic stories",
//     style: "British Female - Emma",
//   },
//   af_nicole: {
//     name: "Nicole",
//     region: "American",
//     gender: "Female",
//     description: "Youthful and energetic voice",
//     style: "American Female - Nicole",
//   },
//   bm_george: {
//     name: "George",
//     region: "British",
//     gender: "Male",
//     description: "Deep and authoritative British voice",
//     style: "British Male - George",
//   },
//   bm_lewis: {
//     name: "Lewis",
//     region: "British",
//     gender: "Male",
//     description: "Friendly and engaging British accent",
//     style: "British Male - Lewis",
//   },
// };

// // Sample preview audio URL (you'll need to create these or use your backend)
// const VOICE_PREVIEWS = {
//   af_bella: "/audio/previews/af_bella_preview.mp3",
//   af_sarah: "/audio/previews/af_sarah_preview.mp3",
//   am_adam: "/audio/previews/am_adam_preview.mp3",
//   am_michael: "/audio/previews/am_michael_preview.mp3",
//   bf_emma: "/audio/previews/bf_emma_preview.mp3",
//   af_nicole: "/audio/previews/af_nicole_preview.mp3",
//   bm_george: "/audio/previews/bm_george_preview.mp3",
//   bm_lewis: "/audio/previews/bm_lewis_preview.mp3",
// };

// // Default preview text
// const PREVIEW_TEXT = "Welcome to Epistoria, where stories come to life.";

// const Voicesettings = () => {
//   // State
//   const [selectedVoice, setSelectedVoice] = useState("af_bella");
//   const [previewingVoice, setPreviewingVoice] = useState(null);
//   const [settings, setSettings] = useState({ speed: 1.0, stability: 0.5 });
//   const [isSaving, setIsSaving] = useState(false);
//   const [isLoadingPreview, setIsLoadingPreview] = useState(false);

//   // Audio element ref for preview
//   const audioRef = useRef(null);

//   // Fetch Saved Preferences
//   useEffect(() => {
//     const saved = localStorage.getItem("voice_settings");
//     if (saved) {
//       try {
//         const parsed = JSON.parse(saved);
//         setSelectedVoice(parsed.voice || "af_bella");
//         setSettings(parsed.settings || { speed: 1.0, stability: 0.5 });
//       } catch (error) {
//         console.error("Error loading voice settings:", error);
//       }
//     }
//   }, []);

//   // Handle voice preview with actual audio
//   const handlePreview = async (voiceId) => {
//     if (previewingVoice === voiceId) {
//       // Stop preview
//       stopPreview();
//       return;
//     }

//     // Stop any current preview
//     stopPreview();

//     try {
//       setIsLoadingPreview(true);
//       setPreviewingVoice(voiceId);

//       // Generate preview audio from backend
//       const response = await fetch(
//         "http://localhost:5000/api/story/generate-audio-preview",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             text: PREVIEW_TEXT,
//             voice: voiceId,
//             speed: settings.speed,
//           }),
//         },
//       );

//       if (!response.ok) {
//         throw new Error("Failed to generate preview");
//       }

//       const data = await response.json();

//       if (data.success && data.data.audio) {
//         // Convert base64 to audio blob
//         const audioBlob = base64ToBlob(data.data.audio, "audio/wav");
//         const audioUrl = URL.createObjectURL(audioBlob);

//         // Create and play audio
//         const audio = new Audio(audioUrl);
//         audioRef.current = audio;

//         audio.onended = () => {
//           setPreviewingVoice(null);
//           URL.revokeObjectURL(audioUrl);
//         };

//         audio.onerror = () => {
//           console.error("Audio preview error");
//           setPreviewingVoice(null);
//           setIsLoadingPreview(false);
//           toast.error("Failed to play audio preview");
//         };

//         await audio.play();
//       }
//     } catch (error) {
//       console.error("Preview error:", error);
//       toast.error("Failed to generate audio preview");
//       setPreviewingVoice(null);
//     } finally {
//       setIsLoadingPreview(false);
//     }
//   };

//   // Helper to stop preview
//   const stopPreview = () => {
//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.currentTime = 0;
//       audioRef.current = null;
//     }
//     setPreviewingVoice(null);
//   };

//   // Helper: Convert base64 to Blob
//   const base64ToBlob = (base64, mimeType) => {
//     const byteCharacters = atob(base64);
//     const byteNumbers = new Array(byteCharacters.length);

//     for (let i = 0; i < byteCharacters.length; i++) {
//       byteNumbers[i] = byteCharacters.charCodeAt(i);
//     }

//     const byteArray = new Uint8Array(byteNumbers);
//     return new Blob([byteArray], { type: mimeType });
//   };

//   // Save settings to localStorage and notify StoryGenerator
//   const handleSave = () => {
//     setIsSaving(true);

//     const voiceSettings = {
//       voice: selectedVoice,
//       settings,
//       lastUpdated: new Date().toISOString(),
//     };

//     localStorage.setItem("voice_settings", JSON.stringify(voiceSettings));

//     // Dispatch custom event so StoryGenerator can listen for changes
//     window.dispatchEvent(
//       new CustomEvent("voiceSettingsUpdated", {
//         detail: voiceSettings,
//       }),
//     );

//     setTimeout(() => {
//       toast.success("Voice settings saved!", {
//         style: {
//           background: "#1e293b",
//           color: "#fff",
//           border: "1px solid rgba(255,255,255,0.1)",
//         },
//         iconTheme: { primary: "#9333ea", secondary: "#fff" },
//       });
//       setIsSaving(false);
//     }, 500);
//   };

//   // Reset to defaults
//   const handleReset = () => {
//     setSelectedVoice("af_bella");
//     setSettings({ speed: 1.0, stability: 0.5 });
//     toast.success("Reset to defaults", {
//       style: {
//         background: "#1e293b",
//         color: "#fff",
//         border: "1px solid rgba(255,255,255,0.1)",
//       },
//       iconTheme: { primary: "#9333ea", secondary: "#fff" },
//     });
//   };

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       stopPreview();
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
//       {/* Background Ambience */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px]"></div>
//         <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-900/10 rounded-full blur-[100px]"></div>
//       </div>

//       <div className="max-w-5xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="mb-10">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-2">
//             Narration Voice Settings
//           </h1>
//           <p className="text-slate-400">
//             Customize the AI voice that will narrate your stories. Your
//             selection will be used for all audio generation.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main List Column */}
//           <div className="lg:col-span-2 space-y-4">
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-lg font-semibold text-white flex items-center gap-2">
//                 <Mic2 size={20} className="text-purple-400" /> Available Voices
//               </h2>
//               <div className="text-sm text-slate-400">
//                 <span className="text-purple-400">Default:</span> Bella
//                 (American Female)
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {Object.entries(VOICE_DETAILS).map(([voiceId, voice]) => {
//                 const isSelected = selectedVoice === voiceId;
//                 const isPreviewing = previewingVoice === voiceId;

//                 return (
//                   <div
//                     key={voiceId}
//                     onClick={() => setSelectedVoice(voiceId)}
//                     className={`relative group p-5 rounded-xl border transition-all cursor-pointer overflow-hidden ${
//                       isSelected
//                         ? "bg-purple-900/20 border-purple-500 shadow-lg shadow-purple-900/20"
//                         : "bg-slate-900/40 border-white/5 hover:bg-slate-800/60 hover:border-white/10"
//                     }`}
//                   >
//                     {/* Active Voice Indicator */}
//                     {isPreviewing && (
//                       <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
//                         <Music className="w-24 h-24 text-purple-400 animate-pulse" />
//                       </div>
//                     )}

//                     <div className="relative z-10">
//                       <div className="flex justify-between items-start">
//                         <div className="flex items-center gap-3">
//                           <div
//                             className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${
//                               isSelected
//                                 ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white"
//                                 : "bg-slate-800 text-slate-400 group-hover:bg-slate-700"
//                             }`}
//                           >
//                             {voice.name.charAt(0)}
//                           </div>
//                           <div>
//                             <h3
//                               className={`font-medium ${isSelected ? "text-white" : "text-slate-300"}`}
//                             >
//                               {voice.name}
//                             </h3>
//                             <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
//                               <span className="uppercase tracking-wider px-2 py-0.5 bg-slate-800 rounded">
//                                 {voice.region}
//                               </span>
//                               <span className="w-1 h-1 rounded-full bg-slate-600"></span>
//                               <span>{voice.gender}</span>
//                             </div>
//                           </div>
//                         </div>

//                         <div className="flex items-center gap-2">
//                           {/* Preview Button */}
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handlePreview(voiceId);
//                             }}
//                             disabled={isLoadingPreview}
//                             className={`p-2 rounded-full transition-colors ${
//                               isPreviewing
//                                 ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
//                                 : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
//                             } ${isLoadingPreview ? "opacity-50 cursor-not-allowed" : ""}`}
//                           >
//                             {isPreviewing ? (
//                               <Pause size={16} />
//                             ) : isLoadingPreview ? (
//                               <RotateCcw size={16} className="animate-spin" />
//                             ) : (
//                               <Play size={16} />
//                             )}
//                           </button>

//                           {/* Selection Checkmark */}
//                           <div
//                             className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
//                               isSelected
//                                 ? "bg-purple-500 border-purple-500 text-white"
//                                 : "border-slate-600 text-transparent"
//                             }`}
//                           >
//                             <Check size={14} strokeWidth={3} />
//                           </div>
//                         </div>
//                       </div>

//                       {/* Voice Description */}
//                       <p className="text-sm text-slate-400 mt-3 pl-15">
//                         {voice.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Settings Sidebar Column */}
//           <div className="space-y-6">
//             <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sticky top-24">
//               <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-6">
//                 <Volume2 size={20} className="text-purple-400" /> Voice Settings
//               </h2>

//               {/* Current Selection Display */}
//               <div className="mb-6 p-4 bg-slate-800/30 rounded-xl border border-white/5">
//                 <div className="flex items-center gap-3 mb-3">
//                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold">
//                     {VOICE_DETAILS[selectedVoice]?.name?.charAt(0) || "B"}
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-white">
//                       {VOICE_DETAILS[selectedVoice]?.name || "Bella"}
//                     </h3>
//                     <p className="text-xs text-slate-400">
//                       {VOICE_DETAILS[selectedVoice]?.style || "American Female"}
//                     </p>
//                   </div>
//                 </div>
//                 <p className="text-sm text-slate-300">
//                   {VOICE_DETAILS[selectedVoice]?.description ||
//                     "Warm and expressive voice"}
//                 </p>
//               </div>

//               {/* Speed Slider */}
//               <div className="mb-6">
//                 <div className="flex justify-between text-sm mb-2">
//                   <span className="text-slate-400">Narration Speed</span>
//                   <span className="text-white font-mono">
//                     {settings.speed.toFixed(1)}x
//                   </span>
//                 </div>
//                 <input
//                   type="range"
//                   min="0.5"
//                   max="2.0"
//                   step="0.1"
//                   value={settings.speed}
//                   onChange={(e) =>
//                     setSettings({
//                       ...settings,
//                       speed: parseFloat(e.target.value),
//                     })
//                   }
//                   className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
//                 />
//                 <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium uppercase tracking-wider">
//                   <span>Slow</span>
//                   <span>Fast</span>
//                 </div>
//               </div>

//               {/* Stability Slider */}
//               <div className="mb-8">
//                 <div className="flex justify-between text-sm mb-2">
//                   <span className="text-slate-400">Voice Stability</span>
//                   <span className="text-white font-mono">
//                     {Math.round(settings.stability * 100)}%
//                   </span>
//                 </div>
//                 <input
//                   type="range"
//                   min="0.1"
//                   max="1.0"
//                   step="0.1"
//                   value={settings.stability}
//                   onChange={(e) =>
//                     setSettings({
//                       ...settings,
//                       stability: parseFloat(e.target.value),
//                     })
//                   }
//                   className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
//                 />
//                 <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium uppercase tracking-wider">
//                   <span>Variable</span>
//                   <span>Monotone</span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="space-y-3">
//                 <button
//                   onClick={handleSave}
//                   disabled={isSaving}
//                   className="w-full py-3 bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isSaving ? (
//                     <RotateCcw className="animate-spin" size={18} />
//                   ) : (
//                     <Save size={18} />
//                   )}
//                   {isSaving ? "Saving..." : "Save Voice Settings"}
//                 </button>

//                 <button
//                   onClick={handleReset}
//                   className="w-full py-3 bg-transparent border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white rounded-xl font-medium transition-all text-sm flex items-center justify-center gap-2"
//                 >
//                   <RotateCcw size={16} />
//                   Reset to Defaults
//                 </button>
//               </div>

//               <div className="mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
//                 <div className="flex items-start gap-3">
//                   <Zap
//                     size={16}
//                     className="text-purple-400 mt-0.5 flex-shrink-0"
//                   />
//                   <p className="text-xs text-purple-200/80 leading-relaxed">
//                     Your selected voice and settings will be used for all story
//                     audio generation. Change these settings anytime from this
//                     page.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Voicesettings;

import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  Check,
  Volume2,
  Save,
  RotateCcw,
  Zap,
  Loader2,
  Settings2,
} from "lucide-react";
import toast from "react-hot-toast";

// --- Constants ---

const VOICE_DETAILS = {
  af_bella: {
    name: "Bella",
    region: "American",
    gender: "Female",
    description: "Warm, expressive, storytelling standard.",
    tags: ["Narration", "Warm"],
  },
  af_sarah: {
    name: "Sarah",
    region: "American",
    gender: "Female",
    description: "Clear, articulate, professional tone.",
    tags: ["News", "Clear"],
  },
  am_adam: {
    name: "Adam",
    region: "American",
    gender: "Male",
    description: "Strong, confident, adventure-ready.",
    tags: ["Heroic", "Deep"],
  },
  am_michael: {
    name: "Michael",
    region: "American",
    gender: "Male",
    description: "Smooth, calming, steady pace.",
    tags: ["Calm", "Soft"],
  },
  bf_emma: {
    name: "Emma",
    region: "British",
    gender: "Female",
    description: "Elegant, polished, classic feel.",
    tags: ["Classic", "Elegant"],
  },
  af_nicole: {
    name: "Nicole",
    region: "American",
    gender: "Female",
    description: "Youthful, energetic, upbeat.",
    tags: ["Young", "Bright"],
  },
  bm_george: {
    name: "George",
    region: "British",
    gender: "Male",
    description: "Deep, authoritative, documentary style.",
    tags: ["Serious", "Deep"],
  },
  bm_lewis: {
    name: "Lewis",
    region: "British",
    gender: "Male",
    description: "Friendly, engaging, conversational.",
    tags: ["Friendly", "Casual"],
  },
};

const PREVIEW_TEXT = "Welcome to *Epistoria*. Stories brought to life.";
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

const ttsText = cleanTextForKokoroTTS(PREVIEW_TEXT);

// --- Component ---

const VoiceSettings = () => {
  // State
  const [selectedVoice, setSelectedVoice] = useState("af_bella");
  const [previewingVoice, setPreviewingVoice] = useState(null); // ID of currently playing voice
  const [loadingVoiceId, setLoadingVoiceId] = useState(null); // ID of loading voice (Fixes global spinner bug)
  const [settings, setSettings] = useState({ speed: 1.0, stability: 0.5 });
  const [isSaving, setIsSaving] = useState(false);

  // Audio Ref
  const audioRef = useRef(null);

  // Load Settings
  useEffect(() => {
    const saved = localStorage.getItem("voice_settings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSelectedVoice(parsed.voice || "af_bella");
        setSettings(parsed.settings || { speed: 1.0, stability: 0.5 });
      } catch (error) {
        console.error("Error loading voice settings:", error);
      }
    }
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => stopPreview();
  }, []);

  // --- Logic ---

  const stopPreview = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPreviewingVoice(null);
    setLoadingVoiceId(null);
  };

  const base64ToBlob = (base64, mimeType) => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    return new Blob([new Uint8Array(byteNumbers)], { type: mimeType });
  };

  const handlePreview = async (voiceId) => {
    if (previewingVoice === voiceId) {
      stopPreview();
      return;
    }

    stopPreview(); // Stop others

    try {
      setLoadingVoiceId(voiceId); // Only show spinner for THIS voice

      const response = await fetch(
        "http://localhost:5000/api/story/generate-audio-preview",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: ttsText,
            voice: voiceId,
            speed: settings.speed,
          }),
        },
      );

      if (!response.ok) throw new Error("Preview generation failed");

      const data = await response.json();

      if (data.success && data.data.audio) {
        const audioBlob = base64ToBlob(data.data.audio, "audio/wav");
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);

        audioRef.current = audio;

        audio.onended = () => {
          setPreviewingVoice(null);
          URL.revokeObjectURL(audioUrl);
        };

        audio.onerror = () => {
          setLoadingVoiceId(null);
          setPreviewingVoice(null);
          toast.error("Audio playback error");
        };

        await audio.play();
        setLoadingVoiceId(null); // Stop loading
        setPreviewingVoice(voiceId); // Set playing
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not generate preview");
      setLoadingVoiceId(null);
      setPreviewingVoice(null);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    const voiceSettings = {
      voice: selectedVoice,
      settings,
      lastUpdated: new Date().toISOString(),
    };

    localStorage.setItem("voice_settings", JSON.stringify(voiceSettings));
    window.dispatchEvent(
      new CustomEvent("voiceSettingsUpdated", { detail: voiceSettings }),
    );

    setTimeout(() => {
      toast.success("Voice settings saved");
      setIsSaving(false);
    }, 600);
  };

  // --- Render ---

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 pt-24 font-sans selection:bg-purple-500/30">
      {/* Subtle Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-slate-900 to-transparent opacity-50"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
              Voice Settings
            </h1>
            <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
              Select the AI persona for your audiobooks. Customize stability and
              speed to match your preferred listening style.
            </p>
          </div>

          {/* Active Voice Badge */}
          <div className="px-4 py-2 bg-slate-900/50 rounded-lg border border-white/5 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Active:
            </span>
            <span className="text-sm font-medium text-white">
              {VOICE_DETAILS[selectedVoice]?.name}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Voice Grid (Left) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(VOICE_DETAILS).map(([id, voice]) => {
                const isSelected = selectedVoice === id;
                const isPlaying = previewingVoice === id;
                const isLoading = loadingVoiceId === id;

                return (
                  <div
                    key={id}
                    onClick={() => setSelectedVoice(id)}
                    className={`group relative p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between h-32 ${
                      isSelected
                        ? "bg-slate-900 border-purple-500/50 shadow-[0_0_30px_-10px_rgba(168,85,247,0.15)]"
                        : "bg-slate-900/30 border-white/5 hover:border-white/10 hover:bg-slate-900/60"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                            isSelected
                              ? "bg-gradient-to-tr from-purple-600 to-slate-900 text-white shadow-lg shadow-purple-900/30"
                              : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          {voice.name.charAt(0)}
                        </div>
                        <div>
                          <h3
                            className={`font-semibold leading-none mb-1 ${isSelected ? "text-white" : "text-slate-300"}`}
                          >
                            {voice.name}
                          </h3>
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                            {voice.region} • {voice.gender}
                          </span>
                        </div>
                      </div>

                      {/* Play/Loading Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePreview(id);
                        }}
                        className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                          isPlaying
                            ? "bg-white text-slate-950"
                            : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {isLoading ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : isPlaying ? (
                          <Pause size={14} fill="currentColor" />
                        ) : (
                          <Play
                            size={14}
                            fill="currentColor"
                            className="ml-0.5"
                          />
                        )}
                      </button>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-end justify-between mt-auto">
                      <p className="text-xs text-slate-500 line-clamp-1 max-w-[85%]">
                        {voice.description}
                      </p>
                      {isSelected && (
                        <Check size={16} className="text-purple-400" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Settings Sidebar (Right) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 bg-slate-900/30 backdrop-blur-md border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                <Settings2 size={18} className="text-purple-400" />
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
                  Fine Tuning
                </h2>
              </div>

              {/* Speed */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-slate-400">Speed</span>
                  <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded text-white">
                    {settings.speed}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={settings.speed}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      speed: parseFloat(e.target.value),
                    })
                  }
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400"
                />
              </div>

              {/* Stability */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-slate-400">Stability</span>
                  <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded text-white">
                    {Math.round(settings.stability * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={settings.stability}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      stability: parseFloat(e.target.value),
                    })
                  }
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400"
                />
                <p className="mt-3 text-[10px] text-slate-500 leading-relaxed">
                  Lower stability produces more emotive, varied performances.
                  Higher stability is more consistent and monotonous.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full py-2.5 bg-white text-slate-950 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSaving ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Save size={16} />
                  )}
                  Save Changes
                </button>

                <button
                  onClick={() => setSettings({ speed: 1.0, stability: 0.5 })}
                  className="w-full py-2.5 bg-transparent text-slate-400 hover:text-white text-xs font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw size={12} />
                  Reset to Default
                </button>
              </div>
            </div>

            {/* Hint Box */}
            <div className="flex gap-3 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
              <Zap size={16} className="text-purple-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-purple-200/70 leading-relaxed">
                Changes made here apply globally to all future story
                generations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceSettings;
