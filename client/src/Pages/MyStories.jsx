// import React, { useState, useEffect } from "react";
// import {
//   Search,
//   Calendar,
//   Trash2,
//   BookOpen,
//   ArrowRight,
//   Filter,
//   Clock,
//   MoreVertical,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// const MyStories = () => {
//   // State
//   const [stories, setStories] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedGenre, setSelectedGenre] = useState("All");

//   // Mock Data (Replace this with your API Call)
//   useEffect(() => {
//     const fetchStories = async () => {
//       // Simulate API delay
//       setTimeout(() => {
//         // --- YOUR API CALL HERE ---
//         // const res = await fetch('/api/stories');
//         // const data = await res.json();

//         const mockData = [
//           {
//             id: 1,
//             title: "The Clockwork Alchemist",
//             excerpt:
//               "In a city built of brass and steam, a young apprentice discovers a formula that can turn metal into memories. But the Guild of Timekeepers is watching...",
//             genre: "Steampunk",
//             tone: "Mysterious",
//             createdAt: "2024-03-10T14:30:00",
//             wordCount: 850,
//           },
//           {
//             id: 2,
//             title: "Echoes of the Void",
//             excerpt:
//               "The signal wasn't meant for human ears. When Commander Vance intercepted the transmission from the dark sector, he realized humanity wasn't alone, and they certainly weren't welcome.",
//             genre: "Sci-Fi",
//             tone: "Dark",
//             createdAt: "2024-03-08T09:15:00",
//             wordCount: 1200,
//           },
//           {
//             id: 3,
//             title: "The Last Dragon's Lullaby",
//             excerpt:
//               "High atop the Spire of Winds, the last dragon refused to sleep. It waited for the knight who promised to return a thousand years ago.",
//             genre: "Fantasy",
//             tone: "Melancholic",
//             createdAt: "2024-03-05T18:45:00",
//             wordCount: 600,
//           },
//         ];
//         setStories(mockData);
//         setIsLoading(false);
//       }, 1000);
//     };

//     fetchStories();
//   }, []);

//   // Filter Logic
//   const filteredStories = stories.filter((story) => {
//     const matchesSearch =
//       story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       story.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesGenre =
//       selectedGenre === "All" || story.genre === selectedGenre;

//     return matchesSearch && matchesGenre;
//   });

//   const uniqueGenres = ["All", ...new Set(stories.map((s) => s.genre))];

//   const handleDelete = (id) => {
//     // --- API DELETE CALL HERE ---
//     if (window.confirm("Are you sure you want to delete this story?")) {
//       setStories(stories.filter((s) => s.id !== id));
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
//       {/* Dynamic Background (Consistent with Generator) */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-0 left-0 w-full h-full bg-slate-950"></div>
//         <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]"></div>
//         <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]"></div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
//           <div>
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-2">
//               My Library
//             </h1>
//             <p className="text-slate-400">
//               Your collection of generated worlds and woven tales.
//             </p>
//           </div>

//           <Link
//             to="/story-generator"
//             className="
//     flex items-center gap-2 px-5 py-2.5
//     bg-gradient-to-tr from-purple-600 to-slate-900
//     text-white rounded-xl font-medium
//     shadow-lg shadow-purple-900/30
//     transition-all duration-300
//     hover:scale-105 hover:shadow-purple-500/25
//     active:scale-100
//   "
//           >
//             <BookOpen size={18} />
//             Create New Story
//           </Link>
//         </div>

//         {/* Search & Filter Toolbar */}
//         <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-4 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 justify-between items-center shadow-lg">
//           {/* Search */}
//           <div className="relative w-full md:w-96">
//             <Search
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
//               size={18}
//             />
//             <input
//               type="text"
//               placeholder="Search by title or content..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-600"
//             />
//           </div>

//           {/* Genre Filter */}
//           <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
//             <Filter size={16} className="text-slate-500 mr-1 flex-shrink-0" />
//             {uniqueGenres.map((genre) => (
//               <button
//                 key={genre}
//                 onClick={() => setSelectedGenre(genre)}
//                 className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
//                   selectedGenre === genre
//                     ? "bg-white text-slate-950 border-white"
//                     : "bg-slate-800/50 text-slate-400 border-white/5 hover:border-white/20 hover:text-white"
//                 }`}
//               >
//                 {genre}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Content Grid */}
//         {isLoading ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[1, 2, 3].map((i) => (
//               <div
//                 key={i}
//                 className="h-64 bg-slate-900/50 rounded-3xl border border-white/5 animate-pulse"
//               ></div>
//             ))}
//           </div>
//         ) : filteredStories.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredStories.map((story) => (
//               <div
//                 key={story.id}
//                 className="group bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-900/10 transition-all duration-300 flex flex-col h-full"
//               >
//                 {/* Card Header */}
//                 <div className="flex justify-between items-start mb-4">
//                   <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20">
//                     {story.genre}
//                   </span>
//                   <div className="flex items-center gap-3 text-slate-500">
//                     <span className="text-xs flex items-center gap-1">
//                       <Clock size={12} />{" "}
//                       {new Date(story.createdAt).toLocaleDateString()}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Card Body */}
//                 <div className="flex-1">
//                   <h3 className="text-xl font-bold text-white mb-3 line-clamp-1 group-hover:text-purple-300 transition-colors">
//                     {story.title}
//                   </h3>
//                   <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
//                     {story.excerpt}
//                   </p>
//                 </div>

//                 {/* Card Footer */}
//                 <div className="pt-4 mt-2 border-t border-white/5 flex items-center justify-between">
//                   <div className="flex items-center gap-2 text-xs text-slate-500">
//                     <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-400">
//                       {story.tone}
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleDelete(story.id)}
//                       className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
//                       title="Delete Story"
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                     <Link
//                       to={`/story/${story.id}`}
//                       className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
//                     >
//                       Read <ArrowRight size={14} />
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           /* Empty State */
//           <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-white/5 border-dashed">
//             <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
//               <BookOpen size={32} />
//             </div>
//             <h3 className="text-xl font-bold text-white mb-2">
//               No stories found
//             </h3>
//             <p className="text-slate-400 mb-6 max-w-md mx-auto">
//               {searchTerm
//                 ? `We couldn't find any stories matching "${searchTerm}".`
//                 : "Your library is empty. Let the AI weave your first tale."}
//             </p>
//             <Link
//               to="/story-generator"
//               className="px-6 py-3 bg-white text-slate-950 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors"
//             >
//               Start Generating
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyStories;
//api integration with MyStories page
import React, { useState, useEffect } from "react";
import {
  Search,
  Trash2,
  BookOpen,
  ArrowRight,
  Filter,
  Clock,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const MyStories = () => {
  const API_BASE_URL = "http://localhost:5000";

  // State
  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [error, setError] = useState(null);

  // Fetch stories on component mount
  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to view your stories");
        setIsLoading(false);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/stories/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch stories");
      }

      if (data.success) {
        setStories(data.data.stories);
      }
    } catch (err) {
      console.error("Error fetching stories:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter Logic
  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || story.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  const uniqueGenres = ["All", ...new Set(stories.map((s) => s.genre))];

  const handleDelete = async (id) => {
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
        setStories(stories.filter((s) => s._id !== id));
      }
    } catch (err) {
      console.error("Error deleting story:", err);
      alert(`Failed to delete story: ${err.message}`);
    }
  };

  const toggleFavorite = async (id) => {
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
        setStories(
          stories.map((s) =>
            s._id === id ? { ...s, isFavorite: data.data.isFavorite } : s,
          ),
        );
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 pt-24">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-slate-950"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-2">
              My Library
            </h1>
            <p className="text-slate-400">
              Your collection of generated worlds and woven tales.
            </p>
          </div>

          <Link
            to="/story-generator"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-tr from-purple-600 to-slate-900 text-white rounded-xl font-medium shadow-lg shadow-purple-900/30 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/25 active:scale-100"
          >
            <BookOpen size={18} />
            Create New Story
          </Link>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-4 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 justify-between items-center shadow-lg">
          {/* Search */}
          <div className="relative w-full md:w-96">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search by title or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder:text-slate-600"
            />
          </div>

          {/* Genre Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <Filter size={16} className="text-slate-500 mr-1 flex-shrink-0" />
            {uniqueGenres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                  selectedGenre === genre
                    ? "bg-white text-slate-950 border-white"
                    : "bg-slate-800/50 text-slate-400 border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-2xl p-6 text-center mb-8">
            <p className="text-red-300">{error}</p>
            <Link
              to="/login"
              className="mt-4 inline-block px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Login
            </Link>
          </div>
        )}

        {/* Content Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 bg-slate-900/50 rounded-3xl border border-white/5 animate-pulse"
              ></div>
            ))}
          </div>
        ) : filteredStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
              <div
                key={story._id}
                className="group bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-900/10 transition-all duration-300 flex flex-col h-full"
              >
                {/* Card Header */}
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20">
                    {story.genre}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleFavorite(story._id)}
                      className={`transition-colors ${
                        story.isFavorite
                          ? "text-yellow-400"
                          : "text-slate-500 hover:text-yellow-400"
                      }`}
                      title={
                        story.isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      <Star
                        size={16}
                        className={story.isFavorite ? "fill-current" : ""}
                      />
                    </button>
                    <span className="text-xs flex items-center gap-1 text-slate-500">
                      <Clock size={12} />
                      {new Date(story.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
                    {story.excerpt}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 mt-2 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-400">
                      {story.tone}
                    </span>
                    <span className="text-slate-600">
                      {story.wordCount} words
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(story._id)}
                      className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Delete Story"
                    >
                      <Trash2 size={16} />
                    </button>
                    <Link
                      to={`/story/${story._id}`}
                      className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      Read <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-white/5 border-dashed">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
              <BookOpen size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              No stories found
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              {searchTerm
                ? `We couldn't find any stories matching "${searchTerm}".`
                : "Your library is empty. Let the AI weave your first tale."}
            </p>
            <Link
              to="/story-generator"
              className="px-6 py-3 bg-white text-slate-950 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors"
            >
              Start Generating
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyStories;
