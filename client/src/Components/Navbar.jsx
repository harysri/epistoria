// export default Navbar;
// Revised Sidebar Component
// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import {
//   Home,
//   LogIn,
//   UserPlus,
//   Sparkles,
//   Menu,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   User,
//   History,
//   LogOut,
//   BookOpen,
//   Settings,
//   HelpCircle,
//   Star,
//   TrendingUp,
// } from "lucide-react";

// const Navbar = ({ children }) => {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const [showProfileDropdown, setShowProfileDropdown] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Check if user is logged in
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, [location.pathname]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login");
//     setShowProfileDropdown(false);
//     setIsMobileMenuOpen(false);
//   };

//   const baseNavItems = [{ path: "/", label: "Home", icon: <Home size={20} /> }];

//   // Only show login/signup if not logged in
//   const authNavItems = !user
//     ? [
//         { path: "/login", label: "Login", icon: <LogIn size={20} /> },
//         { path: "/signup", label: "Sign Up", icon: <UserPlus size={20} /> },
//       ]
//     : [];

//   // Main navigation items (always visible when logged in)
//   const mainNavItems = user
//     ? [
//         {
//           path: "/story-generator",
//           label: "Story Generator",
//           icon: <Sparkles size={20} />,
//         },
//         { path: "/history", label: "History", icon: <History size={20} /> },
//         {
//           path: "/my-stories",
//           label: "My Stories",
//           icon: <BookOpen size={20} />,
//         },
//         { path: "/favorites", label: "Favorites", icon: <Star size={20} /> },
//         {
//           path: "/trending",
//           label: "Trending",
//           icon: <TrendingUp size={20} />,
//         },
//       ]
//     : [];

//   // Secondary navigation items
//   const secondaryNavItems = user
//     ? [
//         { path: "/settings", label: "Settings", icon: <Settings size={20} /> },
//         {
//           path: "/help",
//           label: "Help & Support",
//           icon: <HelpCircle size={20} />,
//         },
//       ]
//     : [];

//   const allNavItems = [
//     ...baseNavItems,
//     ...authNavItems,
//     ...mainNavItems,
//     ...secondaryNavItems,
//   ];

//   return (
//     <>
//       {/* Mobile Top Bar */}
//       <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-950 border-b border-white/10 py-3">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="flex items-center justify-between">
//             {/* Branding */}
//             <Link to="/" className="flex items-center gap-2 group">
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold text-lg">
//                 <Sparkles size={16} />
//               </div>
//               <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                 Epistoria
//               </span>
//             </Link>

//             {/* Right side: Profile & Menu */}
//             <div className="flex items-center gap-3">
//               {user && (
//                 <button
//                   onClick={() => setShowProfileDropdown(!showProfileDropdown)}
//                   className="flex items-center gap-2 text-slate-300 hover:text-white"
//                 >
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
//                     {user.fullName.charAt(0).toUpperCase()}
//                   </div>
//                 </button>
//               )}

//               <button
//                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                 className="text-slate-300 hover:text-white p-2 transition-colors"
//               >
//                 {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Profile Dropdown */}
//         {showProfileDropdown && user && (
//           <div className="absolute top-full right-6 mt-2 w-64 bg-slate-900 border border-white/10 rounded-xl shadow-2xl z-50">
//             <div className="p-4 border-b border-white/10">
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white text-lg font-bold">
//                   {user.fullName.charAt(0).toUpperCase()}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="font-semibold text-white truncate">
//                     {user.fullName}
//                   </p>
//                   <p className="text-sm text-slate-400 truncate">
//                     {user.email}
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="p-2">
//               <Link
//                 to="/profile"
//                 onClick={() => setShowProfileDropdown(false)}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//               >
//                 <User size={18} />
//                 <span>Profile Settings</span>
//               </Link>
//               <button
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors mt-1"
//               >
//                 <LogOut size={18} />
//                 <span>Log Out</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Desktop Sidebar */}
//       <aside
//         className={`hidden md:flex flex-col fixed left-0 top-0 h-screen z-40 bg-slate-950 border-r border-white/10 transition-all duration-300 ${isCollapsed ? "w-20" : "w-64"}`}
//       >
//         {/* Sidebar Header */}
//         <div className="p-6 border-b border-white/10">
//           <div
//             className={`flex items-center relative ${
//               isCollapsed ? "justify-center" : "justify-between"
//             }`}
//           >
//             {/* Logo + Text */}
//             <Link
//               to="/"
//               className="flex items-center gap-2 cursor-pointer group"
//             >
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
//                 <Sparkles size={16} />
//               </div>

//               {!isCollapsed && (
//                 <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                   Epistoria
//                 </span>
//               )}
//             </Link>

//             {/* Collapse / Expand Button (always visible; positioned when collapsed) */}
//             <button
//               onClick={() => setIsCollapsed(!isCollapsed)}
//               className={`text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors ${
//                 isCollapsed ? "absolute right-8" : ""
//               }`}
//             >
//               {isCollapsed ? (
//                 <ChevronRight size={20} />
//               ) : (
//                 <ChevronLeft size={20} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Navigation Items */}
//         <div className="flex-1 overflow-y-auto py-4">
//           {/* Main Navigation */}
//           <nav className="space-y-1 px-3">
//             {allNavItems.map((item) => {
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`relative group flex items-center gap-3 p-3 rounded-lg transition-all
//                     ${
//                       isActive
//                         ? "bg-purple-600/20 text-white border border-purple-500/30"
//                         : "text-slate-300 hover:text-white hover:bg-white/5"
//                     }
//                     ${isCollapsed ? "justify-center" : ""}
//                   `}
//                 >
//                   <div
//                     className={`${isActive ? "text-purple-400" : "text-slate-400"}`}
//                   >
//                     {item.icon}
//                   </div>

//                   {!isCollapsed && (
//                     <span className="font-medium text-sm flex-1">
//                       {item.label}
//                     </span>
//                   )}

//                   {/* Tooltip for collapsed state */}
//                   {isCollapsed && (
//                     <div
//                       className="
//                       absolute top-full mt-3
//                       left-1/2 -translate-x-1/2
//                       z-50
//                       px-4 py-2
//                       text-xs font-medium
//                       bg-slate-900 text-white
//                       border border-purple-500/20
//                       rounded-lg
//                       shadow-2xl
//                       backdrop-blur-sm
//                       opacity-0 translate-y-1
//                       group-hover:opacity-100 group-hover:translate-y-0
//                       transition-all duration-200 ease-out
//                       pointer-events-none
//                       whitespace-nowrap
//                     "
//                     >
//                       {item.label}
//                       <span
//                         className="
//                         absolute -top-1 left-1/2 -translate-x-1/2
//                         w-2 h-2
//                         bg-slate-900
//                         border-l border-t border-purple-500/20
//                         rotate-45
//                       "
//                       />
//                     </div>
//                   )}
//                 </Link>
//               );
//             })}
//           </nav>

//           {/* Divider when logged in */}
//           {user && secondaryNavItems.length > 0 && !isCollapsed && (
//             <div className="px-4 my-4">
//               <div className="h-px bg-white/10"></div>
//             </div>
//           )}

//           {/* Secondary Navigation (when logged in) */}
//           {user && !isCollapsed && secondaryNavItems.length > 0 && (
//             <nav className="space-y-1 px-3 mt-4">
//               {secondaryNavItems.map((item) => {
//                 const isActive = location.pathname === item.path;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center gap-3 p-3 rounded-lg transition-all
//                       ${
//                         isActive
//                           ? "bg-slate-800/50 text-white"
//                           : "text-slate-400 hover:text-white hover:bg-white/5"
//                       }
//                     `}
//                   >
//                     <div>{item.icon}</div>
//                     <span className="font-medium text-sm">{item.label}</span>
//                   </Link>
//                 );
//               })}
//             </nav>
//           )}
//         </div>

//         {/* User Profile Section */}
//         {user ? (
//           <div
//             className={`border-t border-white/10 p-4 ${isCollapsed ? "" : ""}`}
//           >
//             <div
//               className={`relative ${isCollapsed ? "flex justify-center" : ""}`}
//             >
//               <button
//                 onClick={() => setShowProfileDropdown(!showProfileDropdown)}
//                 className={`group w-full flex items-center gap-3 p-2 rounded-lg transition-all hover:bg-white/5 ${
//                   isCollapsed ? "justify-center" : ""
//                 }`}
//               >
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold">
//                   {user.fullName.charAt(0).toUpperCase()}
//                 </div>

//                 {!isCollapsed && (
//                   <div className="flex-1 min-w-0 text-left">
//                     <p className="font-semibold text-white text-sm truncate">
//                       {user.fullName}
//                     </p>
//                     <p className="text-xs text-slate-400 truncate">
//                       {user.email}
//                     </p>
//                   </div>
//                 )}

//                 {!isCollapsed && (
//                   <ChevronLeft
//                     size={16}
//                     className={`text-slate-400 transition-transform ${
//                       showProfileDropdown ? "rotate-90" : "-rotate-90"
//                     }`}
//                   />
//                 )}
//               </button>

//               {/* Profile Dropdown */}
//               {showProfileDropdown && !isCollapsed && (
//                 <div className="absolute bottom-full mb-2 left-0 right-0 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden">
//                   <div className="p-4 border-b border-white/10">
//                     <div className="flex items-center gap-3">
//                       <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white text-lg font-bold">
//                         {user.fullName.charAt(0).toUpperCase()}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="font-semibold text-white truncate">
//                           {user.fullName}
//                         </p>
//                         <p className="text-sm text-slate-400 truncate">
//                           {user.email}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="p-2">
//                     <Link
//                       to="/profile"
//                       onClick={() => setShowProfileDropdown(false)}
//                       className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//                     >
//                       <User size={18} />
//                       <span>Profile Settings</span>
//                     </Link>
//                     <button
//                       onClick={handleLogout}
//                       className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors mt-1"
//                     >
//                       <LogOut size={18} />
//                       <span>Log Out</span>
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         ) : (
//           /* Sidebar Footer (when not logged in) */
//           <div
//             className={`p-4 border-t border-white/10 ${isCollapsed ? "text-center" : ""}`}
//           >
//             {!isCollapsed ? (
//               <div className="text-xs text-slate-500">
//                 <p>© 2024 Epistoria</p>
//                 <p className="mt-1">All rights reserved</p>
//               </div>
//             ) : (
//               <div className="text-xs text-slate-500">©</div>
//             )}
//           </div>
//         )}
//       </aside>

//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm">
//           <div className="fixed top-0 left-0 h-full w-64 bg-slate-950 border-r border-white/10 p-6 animate-in slide-in-from-left-5">
//             {/* Mobile Sidebar Header */}
//             <div className="flex items-center justify-between mb-8">
//               <Link to="/" className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
//                   <Sparkles size={16} />
//                 </div>
//                 <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                   Epistoria
//                 </span>
//               </Link>
//               <button
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className="text-slate-300 hover:text-white p-2"
//               >
//                 <X size={24} />
//               </button>
//             </div>

//             {/* Mobile Navigation */}
//             <nav className="space-y-2">
//               {allNavItems.map((item) => (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={() => setIsMobileMenuOpen(false)}
//                   className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
//                     location.pathname === item.path
//                       ? "bg-purple-600/20 text-white border border-purple-500/30"
//                       : "text-slate-300 hover:text-white hover:bg-white/5"
//                   }`}
//                 >
//                   <div
//                     className={`${location.pathname === item.path ? "text-purple-400" : "text-slate-400"}`}
//                   >
//                     {item.icon}
//                   </div>
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               ))}
//             </nav>

//             {/* User Profile in Mobile Menu */}
//             {user && (
//               <div className="mt-8 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
//                     {user.fullName.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="font-semibold text-white truncate">
//                       {user.fullName}
//                     </p>
//                     <p className="text-sm text-slate-400 truncate">
//                       {user.email}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="space-y-1">
//                   <Link
//                     to="/profile"
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//                   >
//                     <User size={18} />
//                     <span>Profile Settings</span>
//                   </Link>
//                   <button
//                     onClick={handleLogout}
//                     className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors"
//                   >
//                     <LogOut size={18} />
//                     <span>Log Out</span>
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* Mobile Footer */}
//             <div className="absolute bottom-6 left-6 right-6 text-center text-xs text-slate-500">
//               <p>© 2024 Epistoria</p>
//               <p className="mt-1">All rights reserved</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <main
//         className={`min-h-screen transition-all duration-300 pt-16 md:pt-0 ${isCollapsed ? "md:pl-20" : "md:pl-64"}`}
//       >
//         {children}
//       </main>
//     </>
//   );
// };

// export default Navbar;
// Revised Sidebar Component new

// Updated Navbar Component with History Feature worked

// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import {
//   Home,
//   LogIn,
//   UserPlus,
//   Sparkles,
//   Menu,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   User,
//   LogOut,
//   BookOpen,
//   Settings,
//   HelpCircle,
//   Clock,
//   Trash2,
// } from "lucide-react";

// const Navbar = ({ children }) => {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const [showProfileDropdown, setShowProfileDropdown] = useState(false);
//   const [recentPrompts, setRecentPrompts] = useState([]);
//   const [showHistoryDropdown, setShowHistoryDropdown] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();

//   const API_BASE_URL = "http://localhost:5000";

//   // Check if user is logged in
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, [location.pathname]);

//   // // Fetch recent prompts when user is logged in
//   // useEffect(() => {
//   //   if (user) {
//   //     fetchRecentPrompts();
//   //   }
//   // }, [user]);
//   useEffect(() => {
//     if (!user) return;

//     const handleHistoryUpdate = () => {
//       fetchRecentPrompts();
//     };

//     window.addEventListener("history-updated", handleHistoryUpdate);

//     return () => {
//       window.removeEventListener("history-updated", handleHistoryUpdate);
//     };
//   }, [user]);

//   const fetchRecentPrompts = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(
//         `${API_BASE_URL}/api/history/recent?limit=10`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             Accept: "application/json",
//           },
//         },
//       );

//       if (!response.ok) {
//         const text = await response.text();
//         console.error(
//           "Failed to fetch recent prompts: status=",
//           response.status,
//           text,
//         );
//         return;
//       }

//       let data;
//       try {
//         data = await response.json();
//       } catch (err) {
//         const text = await response.text();
//         console.error(
//           "Failed to parse recent prompts JSON:",
//           err,
//           "response:",
//           text,
//         );
//         return;
//       }

//       if (data && data.success) {
//         setRecentPrompts(data.data);
//       } else if (data && !data.success) {
//         console.error("API returned error when fetching recent prompts:", data);
//       }
//     } catch (error) {
//       console.error("Failed to fetch recent prompts:", error);
//     }
//   };

//   const deletePrompt = async (promptId) => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(`${API_BASE_URL}/api/history/${promptId}`, {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           Accept: "application/json",
//         },
//       });

//       if (!response.ok) {
//         const text = await response.text();
//         console.error(
//           "Failed to delete prompt: status=",
//           response.status,
//           text,
//         );
//         return;
//       }

//       let data;
//       try {
//         data = await response.json();
//       } catch (err) {
//         const text = await response.text();
//         console.error(
//           "Failed to parse delete response JSON:",
//           err,
//           "response:",
//           text,
//         );
//         return;
//       }

//       if (data && data.success) {
//         setRecentPrompts(recentPrompts.filter((p) => p._id !== promptId));
//       } else {
//         console.error("API returned error when deleting prompt:", data);
//       }
//     } catch (error) {
//       console.error("Failed to delete prompt:", error);
//     }
//   };

//   const handlePromptClick = (prompt) => {
//     navigate("/story-generator", {
//       state: { prompt: prompt.text, genre: prompt.genre, tone: prompt.tone },
//     });
//     setShowHistoryDropdown(false);
//     setIsMobileMenuOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login");
//     setShowProfileDropdown(false);
//     setIsMobileMenuOpen(false);
//   };

//   const baseNavItems = [{ path: "/", label: "Home", icon: <Home size={20} /> }];

//   const authNavItems = !user
//     ? [
//         { path: "/login", label: "Login", icon: <LogIn size={20} /> },
//         { path: "/signup", label: "Sign Up", icon: <UserPlus size={20} /> },
//       ]
//     : [];

//   const mainNavItems = user
//     ? [
//         {
//           path: "/story-generator",
//           label: "Story Generator",
//           icon: <Sparkles size={20} />,
//         },
//         {
//           path: "/my-stories",
//           label: "My Stories",
//           icon: <BookOpen size={20} />,
//         },
//       ]
//     : [];

//   const secondaryNavItems = user
//     ? [
//         { path: "/settings", label: "Settings", icon: <Settings size={20} /> },
//         {
//           path: "/help",
//           label: "Help & Support",
//           icon: <HelpCircle size={20} />,
//         },
//       ]
//     : [];

//   const allNavItems = [
//     ...baseNavItems,
//     ...authNavItems,
//     ...mainNavItems,
//     ...secondaryNavItems,
//   ];

//   return (
//     <>
//       {/* Mobile Top Bar */}
//       <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-950 border-b border-white/10 py-3">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="flex items-center justify-between">
//             <Link to="/" className="flex items-center gap-2 group">
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold text-lg">
//                 <Sparkles size={16} />
//               </div>
//               <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                 Epistoria
//               </span>
//             </Link>

//             <div className="flex items-center gap-3">
//               {user && (
//                 <button
//                   onClick={() => setShowProfileDropdown(!showProfileDropdown)}
//                   className="flex items-center gap-2 text-slate-300 hover:text-white"
//                 >
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
//                     {user.fullName.charAt(0).toUpperCase()}
//                   </div>
//                 </button>
//               )}

//               <button
//                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                 className="text-slate-300 hover:text-white p-2 transition-colors"
//               >
//                 {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//           </div>
//         </div>

//         {showProfileDropdown && user && (
//           <div className="absolute top-full right-6 mt-2 w-64 bg-slate-900 border border-white/10 rounded-xl shadow-2xl z-50">
//             <div className="p-4 border-b border-white/10">
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white text-lg font-bold">
//                   {user.fullName.charAt(0).toUpperCase()}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="font-semibold text-white truncate">
//                     {user.fullName}
//                   </p>
//                   <p className="text-sm text-slate-400 truncate">
//                     {user.email}
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="p-2">
//               <Link
//                 to="/profile"
//                 onClick={() => setShowProfileDropdown(false)}
//                 className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//               >
//                 <User size={18} />
//                 <span>Profile Settings</span>
//               </Link>
//               <button
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors mt-1"
//               >
//                 <LogOut size={18} />
//                 <span>Log Out</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Desktop Sidebar */}
//       <aside
//         className={`hidden md:flex flex-col fixed left-0 top-0 h-screen z-40 bg-slate-950 border-r border-white/10 transition-all duration-300 ${isCollapsed ? "w-20" : "w-64"}`}
//       >
//         {/* Sidebar Header */}
//         <div className="p-6 border-b border-white/10">
//           <div
//             className={`flex items-center relative ${
//               isCollapsed ? "justify-center" : "justify-between"
//             }`}
//           >
//             <Link
//               to="/"
//               className="flex items-center gap-2 cursor-pointer group"
//             >
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
//                 <Sparkles size={16} />
//               </div>

//               {!isCollapsed && (
//                 <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                   Epistoria
//                 </span>
//               )}
//             </Link>

//             <button
//               onClick={() => setIsCollapsed(!isCollapsed)}
//               className={`text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors ${
//                 isCollapsed ? "absolute right-8" : ""
//               }`}
//             >
//               {isCollapsed ? (
//                 <ChevronRight size={20} />
//               ) : (
//                 <ChevronLeft size={20} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Navigation Items */}
//         <div className="flex-1 overflow-y-auto py-4">
//           <nav className="space-y-1 px-3">
//             {allNavItems.map((item) => {
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`relative group flex items-center gap-3 p-3 rounded-lg transition-all
//                     ${
//                       isActive
//                         ? "bg-purple-600/20 text-white border border-purple-500/30"
//                         : "text-slate-300 hover:text-white hover:bg-white/5"
//                     }
//                     ${isCollapsed ? "justify-center" : ""}
//                   `}
//                 >
//                   <div
//                     className={`${isActive ? "text-purple-400" : "text-slate-400"}`}
//                   >
//                     {item.icon}
//                   </div>

//                   {!isCollapsed && (
//                     <span className="font-medium text-sm flex-1">
//                       {item.label}
//                     </span>
//                   )}

//                   {isCollapsed && (
//                     <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 z-50 px-4 py-2 text-xs font-medium bg-slate-900 text-white border border-purple-500/20 rounded-lg shadow-2xl backdrop-blur-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none whitespace-nowrap">
//                       {item.label}
//                       <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-l border-t border-purple-500/20 rotate-45" />
//                     </div>
//                   )}
//                 </Link>
//               );
//             })}
//           </nav>

//           {/* Recent History Section */}
//           {user && !isCollapsed && (
//             <>
//               <div className="px-4 my-4">
//                 <div className="h-px bg-white/10"></div>
//               </div>

//               <div className="px-3">
//                 <button
//                   onClick={() => setShowHistoryDropdown(!showHistoryDropdown)}
//                   className="w-full flex items-center justify-between p-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
//                 >
//                   <div className="flex items-center gap-3">
//                     <Clock size={20} />
//                     <span className="font-medium text-sm">Recent</span>
//                   </div>
//                   <ChevronLeft
//                     size={16}
//                     className={`transition-transform ${
//                       showHistoryDropdown ? "rotate-90" : "-rotate-90"
//                     }`}
//                   />
//                 </button>

//                 {showHistoryDropdown && (
//                   <div className="mt-2 space-y-1 max-h-64 overflow-y-auto">
//                     {recentPrompts.length > 0 ? (
//                       recentPrompts.map((prompt) => (
//                         <div
//                           key={prompt._id}
//                           className="group relative flex items-start gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
//                         >
//                           <button
//                             onClick={() => handlePromptClick(prompt)}
//                             className="flex-1 text-left"
//                           >
//                             <p className="text-xs text-slate-300 hover:text-white line-clamp-2">
//                               {prompt.text}
//                             </p>
//                             <p className="text-[10px] text-slate-500 mt-1">
//                               {new Date(prompt.createdAt).toLocaleDateString()}
//                             </p>
//                           </button>
//                           <button
//                             onClick={() => deletePrompt(prompt._id)}
//                             className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition-all"
//                           >
//                             <Trash2 size={14} />
//                           </button>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="text-xs text-slate-500 p-3 text-center">
//                         No recent prompts
//                       </p>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </>
//           )}

//           {user && secondaryNavItems.length > 0 && !isCollapsed && (
//             <div className="px-4 my-4">
//               <div className="h-px bg-white/10"></div>
//             </div>
//           )}

//           {user && !isCollapsed && secondaryNavItems.length > 0 && (
//             <nav className="space-y-1 px-3 mt-4">
//               {secondaryNavItems.map((item) => {
//                 const isActive = location.pathname === item.path;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center gap-3 p-3 rounded-lg transition-all
//                       ${
//                         isActive
//                           ? "bg-slate-800/50 text-white"
//                           : "text-slate-400 hover:text-white hover:bg-white/5"
//                       }
//                     `}
//                   >
//                     <div>{item.icon}</div>
//                     <span className="font-medium text-sm">{item.label}</span>
//                   </Link>
//                 );
//               })}
//             </nav>
//           )}
//         </div>

//         {/* User Profile Section */}
//         {user ? (
//           <div
//             className={`border-t border-white/10 p-4 ${isCollapsed ? "" : ""}`}
//           >
//             <div
//               className={`relative ${isCollapsed ? "flex justify-center" : ""}`}
//             >
//               <button
//                 onClick={() => setShowProfileDropdown(!showProfileDropdown)}
//                 className={`group w-full flex items-center gap-3 p-2 rounded-lg transition-all hover:bg-white/5 ${
//                   isCollapsed ? "justify-center" : ""
//                 }`}
//               >
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold">
//                   {user.fullName.charAt(0).toUpperCase()}
//                 </div>

//                 {!isCollapsed && (
//                   <div className="flex-1 min-w-0 text-left">
//                     <p className="font-semibold text-white text-sm truncate">
//                       {user.fullName}
//                     </p>
//                     <p className="text-xs text-slate-400 truncate">
//                       {user.email}
//                     </p>
//                   </div>
//                 )}

//                 {!isCollapsed && (
//                   <ChevronLeft
//                     size={16}
//                     className={`text-slate-400 transition-transform ${
//                       showProfileDropdown ? "rotate-90" : "-rotate-90"
//                     }`}
//                   />
//                 )}
//               </button>

//               {showProfileDropdown && !isCollapsed && (
//                 <div className="absolute bottom-full mb-2 left-0 right-0 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden">
//                   <div className="p-4 border-b border-white/10">
//                     <div className="flex items-center gap-3">
//                       <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white text-lg font-bold">
//                         {user.fullName.charAt(0).toUpperCase()}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="font-semibold text-white truncate">
//                           {user.fullName}
//                         </p>
//                         <p className="text-sm text-slate-400 truncate">
//                           {user.email}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="p-2">
//                     <Link
//                       to="/profile"
//                       onClick={() => setShowProfileDropdown(false)}
//                       className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//                     >
//                       <User size={18} />
//                       <span>Profile Settings</span>
//                     </Link>
//                     <button
//                       onClick={handleLogout}
//                       className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors mt-1"
//                     >
//                       <LogOut size={18} />
//                       <span>Log Out</span>
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         ) : (
//           <div
//             className={`p-4 border-t border-white/10 ${isCollapsed ? "text-center" : ""}`}
//           >
//             {!isCollapsed ? (
//               <div className="text-xs text-slate-500">
//                 <p>© 2024 Epistoria</p>
//                 <p className="mt-1">All rights reserved</p>
//               </div>
//             ) : (
//               <div className="text-xs text-slate-500">©</div>
//             )}
//           </div>
//         )}
//       </aside>

//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm">
//           <div className="fixed top-0 left-0 h-full w-64 bg-slate-950 border-r border-white/10 p-6 overflow-y-auto animate-in slide-in-from-left-5">
//             <div className="flex items-center justify-between mb-8">
//               <Link to="/" className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
//                   <Sparkles size={16} />
//                 </div>
//                 <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                   Epistoria
//                 </span>
//               </Link>
//               <button
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className="text-slate-300 hover:text-white p-2"
//               >
//                 <X size={24} />
//               </button>
//             </div>

//             <nav className="space-y-2">
//               {allNavItems.map((item) => (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={() => setIsMobileMenuOpen(false)}
//                   className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
//                     location.pathname === item.path
//                       ? "bg-purple-600/20 text-white border border-purple-500/30"
//                       : "text-slate-300 hover:text-white hover:bg-white/5"
//                   }`}
//                 >
//                   <div
//                     className={`${location.pathname === item.path ? "text-purple-400" : "text-slate-400"}`}
//                   >
//                     {item.icon}
//                   </div>
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               ))}
//             </nav>

//             {/* Recent History in Mobile */}
//             {user && (
//               <>
//                 <div className="my-6 h-px bg-white/10"></div>
//                 <div>
//                   <div className="flex items-center gap-2 text-slate-400 mb-3 px-3">
//                     <Clock size={18} />
//                     <span className="font-medium text-sm">Recent</span>
//                   </div>
//                   <div className="space-y-1 max-h-48 overflow-y-auto">
//                     {recentPrompts.length > 0 ? (
//                       recentPrompts.map((prompt) => (
//                         <button
//                           key={prompt._id}
//                           onClick={() => handlePromptClick(prompt)}
//                           className="w-full text-left p-3 rounded-lg hover:bg-white/5 transition-colors"
//                         >
//                           <p className="text-xs text-slate-300 line-clamp-2">
//                             {prompt.text}
//                           </p>
//                           <p className="text-[10px] text-slate-500 mt-1">
//                             {new Date(prompt.createdAt).toLocaleDateString()}
//                           </p>
//                         </button>
//                       ))
//                     ) : (
//                       <p className="text-xs text-slate-500 p-3 text-center">
//                         No recent prompts
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </>
//             )}

//             {user && (
//               <div className="mt-8 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
//                     {user.fullName.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="font-semibold text-white truncate">
//                       {user.fullName}
//                     </p>
//                     <p className="text-sm text-slate-400 truncate">
//                       {user.email}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="space-y-1">
//                   <Link
//                     to="/profile"
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
//                   >
//                     <User size={18} />
//                     <span>Profile Settings</span>
//                   </Link>
//                   <button
//                     onClick={handleLogout}
//                     className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors"
//                   >
//                     <LogOut size={18} />
//                     <span>Log Out</span>
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div className="mt-8 text-center text-xs text-slate-500">
//               <p>© 2024 Epistoria</p>
//               <p className="mt-1">All rights reserved</p>
//             </div>
//           </div>
//         </div>
//       )}

//       <main
//         className={`min-h-screen transition-all duration-300 pt-16 md:pt-0 ${isCollapsed ? "md:pl-20" : "md:pl-64"}`}
//       >
//         {children}
//       </main>
//     </>
//   );
// };

// export default Navbar;

//new
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast"; // Import Toast
import {
  Home,
  LogIn,
  UserPlus,
  Sparkles,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  BookOpen,
  Settings,
  HelpCircle,
  Clock,
  Trash2,
} from "lucide-react";

const currentYear = new Date().getFullYear();
const Navbar = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [recentPrompts, setRecentPrompts] = useState([]);
  const [showHistoryDropdown, setShowHistoryDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:5000";

  // Check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!user) return;

    const handleHistoryUpdate = () => {
      fetchRecentPrompts();
    };

    window.addEventListener("history-updated", handleHistoryUpdate);
    // Initial fetch
    fetchRecentPrompts();

    return () => {
      window.removeEventListener("history-updated", handleHistoryUpdate);
    };
  }, [user]);

  const fetchRecentPrompts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${API_BASE_URL}/api/history/recent?limit=10`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );

      if (!response.ok) {
        return;
      }

      const data = await response.json();

      if (data && data.success) {
        setRecentPrompts(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch recent prompts:", error);
    }
  };

  const deletePrompt = async (promptId, e) => {
    // Prevent triggering the parent click (navigation)
    e.stopPropagation();

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/history/${promptId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!response.ok) return;

      const data = await response.json();

      if (data && data.success) {
        setRecentPrompts(recentPrompts.filter((p) => p._id !== promptId));
        toast.success("Item removed from history", {
          style: {
            background: "#1e293b",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        });
      }
    } catch (error) {
      console.error("Failed to delete prompt:", error);
    }
  };

  const handlePromptClick = (prompt) => {
    navigate("/story-generator", {
      state: { prompt: prompt.text, genre: prompt.genre, tone: prompt.tone },
    });
    // Optional: Don't close dropdown on desktop, but close menu on mobile
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setShowProfileDropdown(false);
    setIsMobileMenuOpen(false);

    navigate("/login");

    // Toast Notification
    toast.success("Successfully logged out", {
      duration: 3000,
      position: "top-center",
      style: {
        background: "#0f172a",
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
      },
      iconTheme: {
        primary: "#9333ea", // Purple to match theme
        secondary: "#fff",
      },
    });
  };

  const baseNavItems = [{ path: "/", label: "Home", icon: <Home size={20} /> }];

  const authNavItems = !user
    ? [
        { path: "/login", label: "Login", icon: <LogIn size={20} /> },
        { path: "/signup", label: "Sign Up", icon: <UserPlus size={20} /> },
      ]
    : [];

  const mainNavItems = user
    ? [
        {
          path: "/story-generator",
          label: "Story Generator",
          icon: <Sparkles size={20} />,
        },
        {
          path: "/my-stories",
          label: "My Stories",
          icon: <BookOpen size={20} />,
        },
      ]
    : [];

  const secondaryNavItems = user
    ? [
        {
          path: "/voice-settings",
          label: "Settings",
          icon: <Settings size={20} />,
        },
        {
          path: "/support",
          label: "Help & Support",
          icon: <HelpCircle size={20} />,
        },
      ]
    : [];

  const allNavItems = [...baseNavItems, ...authNavItems, ...mainNavItems];

  return (
    <>
      {/* Toast Container */}
      <Toaster />

      {/* Mobile Top Bar */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-950 border-b border-white/10 h-14">
        <div className="max-w-7xl mx-auto px-6 h-full">
          <div className="flex items-center justify-between h-full">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold text-lg">
                <Sparkles size={16} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
                Epistoria
              </span>
            </Link>

            <div className="flex items-center gap-3">
              {user && (
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                </button>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-300 hover:text-white p-2 transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed left-0 top-0 h-screen z-40 bg-slate-950 border-r border-white/10 transition-all duration-300 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/10">
          <div
            className={`flex items-center relative ${
              isCollapsed ? "justify-center" : "justify-between"
            }`}
          >
            <Link
              to="/"
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
                <Sparkles size={16} />
              </div>

              {!isCollapsed && (
                <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
                  Epistoria
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className={`text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-colors ${
                isCollapsed ? "absolute right-8" : ""
              }`}
            >
              {isCollapsed ? (
                <ChevronRight size={20} />
              ) : (
                <ChevronLeft size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {allNavItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative group flex items-center gap-3 p-3 rounded-lg transition-all
                    ${
                      isActive
                        ? "bg-purple-600/20 text-white border border-purple-500/30"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }
                    ${isCollapsed ? "justify-center" : ""}
                  `}
                >
                  <div
                    className={`${
                      isActive ? "text-purple-400" : "text-slate-400"
                    }`}
                  >
                    {item.icon}
                  </div>

                  {!isCollapsed && (
                    <span className="font-medium text-sm flex-1">
                      {item.label}
                    </span>
                  )}

                  {isCollapsed && (
                    <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 z-50 px-4 py-2 text-xs font-medium bg-slate-900 text-white border border-purple-500/20 rounded-lg shadow-2xl backdrop-blur-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none whitespace-nowrap">
                      {item.label}
                      <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-l border-t border-purple-500/20 rotate-45" />
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Recent History Section - Enhanced Styling */}
          {user && !isCollapsed && (
            <>
              <div className="px-4 my-4">
                <div className="h-px bg-white/10"></div>
              </div>

              <div className="px-3">
                <button
                  onClick={() => setShowHistoryDropdown(!showHistoryDropdown)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                    showHistoryDropdown
                      ? "text-white bg-white/5"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Clock
                      size={20}
                      className={showHistoryDropdown ? "text-purple-400" : ""}
                    />
                    <span className="font-medium text-sm">Recent</span>
                  </div>
                  <ChevronLeft
                    size={16}
                    className={`transition-transform duration-300 ${
                      showHistoryDropdown ? "rotate-270" : "-rotate-90"
                    }`}
                  />
                </button>

                {showHistoryDropdown && (
                  <div className="mt-2 space-y-1 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {recentPrompts.length > 0 ? (
                      recentPrompts.map((prompt) => (
                        <div
                          key={prompt._id}
                          className="group relative flex items-center gap-2 p-2.5 rounded-lg hover:bg-slate-800/50 transition-all duration-200 border-l-2 border-transparent hover:border-purple-500/50 cursor-pointer"
                          onClick={() => handlePromptClick(prompt)}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-300 group-hover:text-white font-medium truncate transition-colors">
                              {prompt.text}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-0.5 font-mono group-hover:text-slate-400 transition-colors">
                              {new Date(prompt.createdAt).toLocaleDateString(
                                undefined,
                                { month: "short", day: "numeric" },
                              )}{" "}
                              • {prompt.genre}
                            </p>
                          </div>

                          <button
                            onClick={(e) => deletePrompt(prompt._id, e)}
                            className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-all duration-200"
                            title="Remove from history"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4 border border-dashed border-white/5 rounded-lg">
                        <p className="text-xs text-slate-500">
                          No recent history
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {user && secondaryNavItems.length > 0 && !isCollapsed && (
            <div className="px-4 my-4">
              <div className="h-px bg-white/10"></div>
            </div>
          )}

          {user && !isCollapsed && secondaryNavItems.length > 0 && (
            <nav className="space-y-1 px-3 mt-4">
              {secondaryNavItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all
                      ${
                        isActive
                          ? "bg-slate-800/50 text-white"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }
                    `}
                  >
                    <div>{item.icon}</div>
                    <span className="font-medium text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {/* User Profile Section */}
        {user ? (
          <div
            className={`border-t border-white/10 p-4 ${isCollapsed ? "" : ""}`}
          >
            <div
              className={`relative ${isCollapsed ? "flex justify-center" : ""}`}
            >
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className={`group w-full flex items-center gap-3 p-2 rounded-lg transition-all hover:bg-white/5 ${
                  isCollapsed ? "justify-center" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white font-bold">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>

                {!isCollapsed && (
                  <div className="flex-1 min-w-0 text-left">
                    <p className="font-semibold text-white text-sm truncate">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {user.email}
                    </p>
                  </div>
                )}

                {!isCollapsed && (
                  <ChevronLeft
                    size={16}
                    className={`text-slate-400 transition-transform ${
                      showProfileDropdown ? "rotate-90" : "-rotate-90"
                    }`}
                  />
                )}
              </button>

              {showProfileDropdown && !isCollapsed && (
                <div className="absolute bottom-full mb-2 left-0 right-0 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-2 duration-200">
                  <div className="p-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white text-lg font-bold">
                        {user.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">
                          {user.fullName}
                        </p>
                        <p className="text-sm text-slate-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-2">
                    <Link
                      to="/profile"
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
                    >
                      <User size={18} />
                      <span>Profile Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors mt-1"
                    >
                      <LogOut size={18} />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`
    mt-auto 
    px-4 py-3 
    border-t border-white/10 
    transition-all duration-300
    ${isCollapsed ? "flex justify-center" : ""}
  `}
          >
            {!isCollapsed ? (
              <div className="space-y-1 text-xs text-slate-500 leading-relaxed">
                <p className="whitespace-nowrap">
                  © {currentYear}{" "}
                  <span className="font-medium text-slate-400">
                    Epistoria AI
                  </span>
                </p>
                <p className="text-[11px] text-slate-600">
                  Built for the future of storytelling
                </p>
              </div>
            ) : (
              <div className="relative group">
                <div
                  className="
      text-xs font-medium cursor-default
      text-slate-400 group-hover:text-purple-400
      transition-colors duration-200
    "
                >
                  ©
                </div>

                <div
                  className="
      absolute bottom-full mb-2 left-1/2 -translate-x-1/2
      px-2 py-1 rounded-md
      bg-purple-900 text-xs text-slate-400
      opacity-0 group-hover:opacity-100
      transition-opacity duration-200
      whitespace-nowrap pointer-events-none
    "
                >
                  © Epistoria AI
                </div>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm">
          <div className="fixed top-0 left-0 h-full w-64 bg-slate-950 border-r border-white/10 p-6 overflow-y-auto animate-in slide-in-from-left-5">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-slate-900 flex items-center justify-center text-white">
                  <Sparkles size={16} />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
                  Epistoria
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white p-2"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="space-y-2">
              {allNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? "bg-purple-600/20 text-white border border-purple-500/30"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-purple-400"
                        : "text-slate-400"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Recent History in Mobile - Matched Styling */}
            {user && (
              <>
                <div className="my-6 h-px bg-white/10"></div>
                <div>
                  <div className="flex items-center gap-2 text-slate-400 mb-3 px-3">
                    <Clock size={18} />
                    <span className="font-medium text-sm">Recent</span>
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {recentPrompts.length > 0 ? (
                      recentPrompts.map((prompt) => (
                        <div
                          key={prompt._id}
                          className="flex items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                        >
                          <button
                            onClick={() => handlePromptClick(prompt)}
                            className="flex-1 text-left min-w-0"
                          >
                            <p className="text-xs text-slate-300 line-clamp-1 font-medium">
                              {prompt.text}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">
                              {new Date(prompt.createdAt).toLocaleDateString()}
                            </p>
                          </button>
                          <button
                            onClick={(e) => deletePrompt(prompt._id, e)}
                            className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 p-3 text-center border border-dashed border-white/5 rounded">
                        No recent prompts
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}

            {user && (
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">
                      {user.fullName}
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <Link
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
                  >
                    <User size={18} />
                    <span>Profile Settings</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <LogOut size={18} />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            )}

            {/* Secondary navigation in mobile (Settings / Help) - shown once below recent */}
            {user && secondaryNavItems.length > 0 && (
              <nav className="space-y-2 px-3 mt-4">
                {secondaryNavItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      location.pathname === item.path
                        ? "bg-slate-800/50 text-white"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div>{item.icon}</div>
                    <span className="font-medium text-sm">{item.label}</span>
                  </Link>
                ))}
              </nav>
            )}

            <div className="mt-8 text-center text-xs text-slate-500">
              <p>
                © {currentYear} Epistoria AI. Built for the future of
                storytelling.
              </p>
              <p className="mt-1">All rights reserved</p>
            </div>
          </div>
        </div>
      )}

      <main
        className={`min-h-screen transition-all duration-300 pt-14 md:pt-0 ${
          isCollapsed ? "md:pl-20" : "md:pl-64"
        }`}
      >
        {children}
      </main>
    </>
  );
};

export default Navbar;
