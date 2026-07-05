import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Camera,
  Save,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const API_BASE_URL = "http://localhost:5000";

const Profile = () => {
  const navigate = useNavigate();

  // User State
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    avatar: null,
  });

  // Password State
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // Visibility Toggles
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Status States
  const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
  const [passwordStatus, setPasswordStatus] = useState({
    type: "",
    message: "",
  });

  // Loading States
  const [loading, setLoading] = useState(true);
  const [profileSubmitting, setProfileSubmitting] = useState(false);
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);

  const avatarInitial = user.fullName?.trim()?.charAt(0)?.toUpperCase() || "U";

  const togglePassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
            return;
          }
          throw new Error("Failed to load profile");
        }

        const data = await res.json();
        setUser({ fullName: data.fullName, email: data.email, avatar: null });
      } catch (err) {
        setProfileStatus({ type: "error", message: err.message });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileSubmitting(true);
    setProfileStatus({ type: "", message: "" });

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName: user.fullName,
          email: user.email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      setProfileStatus({
        type: "success",
        message: "Profile updated successfully!",
      });
    } catch (err) {
      setProfileStatus({ type: "error", message: err.message });
    } finally {
      setProfileSubmitting(false);
    }

    setTimeout(() => setProfileStatus({ type: "", message: "" }), 3000);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      setPasswordStatus({
        type: "error",
        message: "New passwords do not match.",
      });
      return;
    }

    setPasswordSubmitting(true);
    setPasswordStatus({ type: "", message: "" });

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: passwords.current,
          newPassword: passwords.new,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      setPasswordStatus({
        type: "success",
        message: "Password changed securely.",
      });
      setPasswords({ current: "", new: "", confirm: "" });
    } catch (err) {
      setPasswordStatus({ type: "error", message: err.message });
    } finally {
      setPasswordSubmitting(false);
    }

    setTimeout(() => setPasswordStatus({ type: "", message: "" }), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12 px-4 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12 px-4 md:px-8">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Account Settings
          </h1>
          <p className="text-slate-400">
            Manage your Epistoria profile and security preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Avatar & Quick Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl">
              <div className="relative inline-block mb-6 group cursor-pointer">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-purple-600 to-slate-900 overflow-hidden flex items-center justify-center relative z-10 transition-transform group-hover:scale-105 shadow-lg">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-white">
                      {avatarInitial}
                    </span>
                  )}
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <Camera className="text-white" size={24} />
                </div>
                {/* Glowing ring */}
                <div className="absolute inset-0 rounded-full border-2 border-purple-500 opacity-0 group-hover:opacity-100 group-hover:animate-pulse z-0 scale-110 transition-all"></div>
              </div>

              <h2 className="text-xl font-bold text-white mb-1">
                {user.fullName}
              </h2>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-4">
                <Shield size={14} className="text-purple-400" />
                <span>Pro Chronicler</span>
              </div>
              <p className="text-xs text-slate-500 border-t border-white/5 pt-4 mt-4">
                Member since {new Date().getFullYear()}
              </p>
            </div>
          </div>

          {/* Right Column: Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section: Profile Information */}
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                  <User size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Profile Information
                </h3>
              </div>

              {profileStatus.message && (
                <div
                  className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm ${profileStatus.type === "success" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}
                >
                  {profileStatus.type === "success" ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  {profileStatus.message}
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-3.5 text-slate-500"
                    />
                    <input
                      type="text"
                      value={user.fullName}
                      onChange={(e) =>
                        setUser({ ...user, fullName: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-3.5 text-slate-500"
                    />
                    <input
                      type="email"
                      value={user.email}
                      onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    disabled={profileSubmitting}
                    className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all transform ${
                      !profileSubmitting
                        ? "bg-gradient-to-r from-purple-600 to-slate-900 text-white shadow-lg hover:scale-105 hover:shadow-purple-500/25"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {profileSubmitting ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Save size={18} />
                    )}
                    {profileSubmitting ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>

            {/* Section: Change Password */}
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                  <Lock size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white">Security</h3>
              </div>

              {passwordStatus.message && (
                <div
                  className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm ${passwordStatus.type === "success" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}
                >
                  {passwordStatus.type === "success" ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  {passwordStatus.message}
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-5">
                {/* Current Password */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Current Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-3.5 text-slate-500"
                    />
                    <input
                      type={showPassword.current ? "text" : "password"}
                      value={passwords.current}
                      onChange={(e) =>
                        setPasswords({ ...passwords, current: e.target.value })
                      }
                      placeholder="••••••••"
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => togglePassword("current")}
                      className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword.current ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-4 top-3.5 text-slate-500"
                      />
                      <input
                        type={showPassword.new ? "text" : "password"}
                        value={passwords.new}
                        onChange={(e) =>
                          setPasswords({ ...passwords, new: e.target.value })
                        }
                        placeholder="••••••••"
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => togglePassword("new")}
                        className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword.new ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                      Confirm New
                    </label>
                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-4 top-3.5 text-slate-500"
                      />
                      <input
                        type={showPassword.confirm ? "text" : "password"}
                        value={passwords.confirm}
                        onChange={(e) =>
                          setPasswords({
                            ...passwords,
                            confirm: e.target.value,
                          })
                        }
                        placeholder="••••••••"
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => togglePassword("confirm")}
                        className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword.confirm ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    disabled={
                      !passwords.current ||
                      !passwords.new ||
                      !passwords.confirm ||
                      passwordSubmitting
                    }
                    className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all transform ${
                      passwords.current &&
                      passwords.new &&
                      passwords.confirm &&
                      !passwordSubmitting
                        ? "bg-gradient-to-r from-purple-600 to-slate-900 text-white shadow-lg hover:scale-105 hover:shadow-purple-500/25"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {passwordSubmitting ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Shield size={18} />
                    )}
                    {passwordSubmitting ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
