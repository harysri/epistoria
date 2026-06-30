import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Download,
  Share2,
  Trash2,
  Edit,
  Star,
  Clock,
  BookOpen,
  Volume2,
  Play,
  Pause,
  RefreshCw,
  Copy,
  Check,
} from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";

const StoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:5000";

  // State
  const [story, setStory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const [currentVoice, setCurrentVoice] = useState(() => {
    try {
      const stored = localStorage.getItem("voice_settings");
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          voice: parsed.voice || "af_bella",
          speed: parsed.settings?.speed || 1.0,
          stability: parsed.settings?.stability || 0.5,
        };
      }
    } catch (e) {
      // ignore
    }
    return { voice: "af_bella", speed: 1.0, stability: 0.5 };
  });

  const audioRef = useRef(null);

  // Fetch story on mount
  useEffect(() => {
    fetchStory();
  }, [id]);

  const fetchStory = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to view stories");
        setIsLoading(false);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/stories/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch story");
      }

      if (data.success) {
        setStory(data.data);
      }
    } catch (err) {
      console.error("Error fetching story:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${API_BASE_URL}/api/stories/${id}/favorite`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to toggle favorite");
      }

      if (data.success) {
        setStory({ ...story, isFavorite: data.data.isFavorite });
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this story?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/stories/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete story");
      }

      if (data.success) {
        navigate("/my-stories");
      }
    } catch (err) {
      console.error("Error deleting story:", err);
      alert(`Failed to delete story: ${err.message}`);
    }
  };

  const downloadStory = () => {
    if (!story) return;

    const blob = new Blob([story.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${story.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadPDF = async () => {
    if (!story) return;

    setIsGeneratingPDF(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/story/generate-pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: story.title,
          story: story.content,
          metadata: {
            genre: story.genre,
            tone: story.tone,
            originalPrompt: story.prompt,
            generatedAt: story.createdAt,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate PDF");
      }

      if (data.success && data.data.pdf) {
        const pdfBlob = base64ToBlob(data.data.pdf, "application/pdf");
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = data.data.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error("PDF generation error:", err);
      alert(`Failed to generate PDF: ${err.message}`);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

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

  // const cleanTextForKokoroTTS = (text) => {
  //   if (!text) return "";

  //   return (
  //     text
  //       // bold / emphasis
  //       .replace(/\*\*(.*?)\*\*/g, "$1")
  //       .replace(/\*(.*?)\*/g, "$1")
  //       .replace(/_(.*?)_/g, "$1")

  //       // inline code
  //       .replace(/`(.*?)`/g, "$1")

  //       // extra cleanup
  //       .replace(/\s+/g, " ")
  //       .trim()
  //   );
  // };
  // const ttsText = cleanTextForKokoroTTS(story.content);

  const generateAudio = async (overrides = {}) => {
    if (!story) return;

    setIsGeneratingAudio(true);

    // choose voice/speed from overrides or currentVoice
    const voiceToUse = overrides.voice || currentVoice.voice || "af_bella";
    const speedToUse = overrides.speed ?? currentVoice.speed ?? 1.0;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/story/generate-audio`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: story.content,
          voice: voiceToUse,
          speed: speedToUse,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate audio");
      }

      if (data.success && data.data.audio) {
        const audioBlob = base64ToBlob(data.data.audio, "audio/wav");
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      }
    } catch (err) {
      console.error("Audio generation error:", err);
      alert(`Failed to generate audio: ${err.message}`);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const base64ToBlob = (base64, mimeType) => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  };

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

  const copyToClipboard = () => {
    if (!story) return;

    navigator.clipboard.writeText(story.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Audio event listeners
  useEffect(() => {
    const currentAudioRef = audioRef.current;

    if (currentAudioRef) {
      const handleEnded = () => setIsPlaying(false);
      const handlePause = () => setIsPlaying(false);
      const handlePlay = () => setIsPlaying(true);

      currentAudioRef.addEventListener("ended", handleEnded);
      currentAudioRef.addEventListener("pause", handlePause);
      currentAudioRef.addEventListener("play", handlePlay);

      return () => {
        if (currentAudioRef) {
          currentAudioRef.removeEventListener("ended", handleEnded);
          currentAudioRef.removeEventListener("pause", handlePause);
          currentAudioRef.removeEventListener("play", handlePlay);
        }
      };
    }
  }, [audioUrl]);

  // Listen for voice settings updates and apply them here
  useEffect(() => {
    const handleVoiceSettingsUpdate = (event) => {
      const newSettings = event.detail;
      const newVoice = {
        voice: newSettings.voice,
        speed: newSettings.settings?.speed ?? 1.0,
        stability: newSettings.settings?.stability ?? 0.5,
      };
      setCurrentVoice(newVoice);
      console.log("StoryDetail voice settings updated:", newVoice);

      // If we already have an audio playback URL, regenerate audio with new voice
      if (audioUrl) {
        // clear current audio and regenerate with overrides
        setAudioUrl(null);
        generateAudio({ voice: newVoice.voice, speed: newVoice.speed });
      }
    };

    window.addEventListener("voiceSettingsUpdated", handleVoiceSettingsUpdate);
    return () => {
      window.removeEventListener(
        "voiceSettingsUpdated",
        handleVoiceSettingsUpdate,
      );
    };
  }, [audioUrl, currentVoice]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 animate-pulse">
            <div className="h-8 bg-slate-800 rounded w-3/4 mb-6"></div>
            <div className="space-y-3">
              <div className="h-4 bg-slate-800 rounded"></div>
              <div className="h-4 bg-slate-800 rounded"></div>
              <div className="h-4 bg-slate-800 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-red-900/20 border border-red-500/50 rounded-3xl p-8 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-red-400" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Story Not Found
            </h2>
            <p className="text-red-300 mb-6">
              {error || "This story doesn't exist."}
            </p>
            <Link
              to="/my-stories"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-950 rounded-xl font-bold hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Library
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24 pb-20">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-slate-950"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Navigation */}
        <div className="mb-6">
          <Link
            to="/my-stories"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="font-medium">Back to Library</span>
          </Link>
        </div>

        {/* Story Card */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header with Actions */}
          <div className="border-b border-white/10 bg-slate-950/30 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Title Section */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  {story.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-sm font-medium border border-purple-500/20">
                    {story.genre}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-400 text-sm">
                    {story.tone}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-slate-500">
                    <Clock size={14} />
                    {new Date(story.createdAt).toLocaleDateString()}
                  </span>
                  <span className="text-sm text-slate-500">
                    {story.wordCount} words
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleFavorite}
                  className={`p-3 rounded-xl transition-all ${
                    story.isFavorite
                      ? "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"
                      : "bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-yellow-400"
                  }`}
                  title={
                    story.isFavorite
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  <Star
                    size={20}
                    className={story.isFavorite ? "fill-current" : ""}
                  />
                </button>

                <button
                  onClick={copyToClipboard}
                  className="p-3 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check size={20} className="text-green-400" />
                  ) : (
                    <Copy size={20} />
                  )}
                </button>

                <button
                  onClick={downloadStory}
                  className="p-3 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  title="Download as text"
                >
                  <Download size={20} />
                </button>

                <button
                  onClick={downloadPDF}
                  disabled={isGeneratingPDF}
                  className="p-3 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-wait"
                  title="Download as PDF"
                >
                  {isGeneratingPDF ? (
                    <RefreshCw size={20} className="animate-spin" />
                  ) : (
                    <Download size={20} />
                  )}
                </button>

                <button
                  onClick={handleDelete}
                  className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-xl transition-all"
                  title="Delete story"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Story Content */}
          <div className="p-8 md:p-12">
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
              {formatText(story.content)}
            </div>
          </div>

          {/* Original Prompt Section */}
          {story.prompt && (
            <div className="border-t border-white/10 bg-slate-950/30 p-6">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Original Prompt
              </h3>
              <p className="text-slate-300 italic">"{story.prompt}"</p>
            </div>
          )}

          {/* Audio Player Footer */}
          <div className="border-t border-white/10 bg-slate-950/50 p-6">
            <div className="flex items-center gap-4">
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
                <div className="text-sm text-slate-400 mb-2 font-medium">
                  {isGeneratingAudio
                    ? "Generating narration..."
                    : isPlaying
                      ? "Playing narration..."
                      : audioUrl
                        ? "Ready to play"
                        : "Click play to generate audio narration"}
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ${
                      isPlaying ? "w-1/2" : "w-0"
                    }`}
                  ></div>
                </div>
              </div>

              {audioUrl && (
                <button
                  onClick={() => {
                    const a = document.createElement("a");
                    a.href = audioUrl;
                    a.download = `${story.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_narration.wav`;
                    a.click();
                  }}
                  className="p-3 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  title="Download audio"
                >
                  <Volume2 size={20} />
                </button>
              )}
            </div>
          </div>

          {/* Hidden Audio Element */}
          {audioUrl && <audio ref={audioRef} src={audioUrl} />}
        </div>
      </div>
    </div>
  );
};

export default StoryDetail;
