import { useState } from "react";
import { toast } from "react-toastify";
import { LuUser, LuLock, LuInfo } from "react-icons/lu";
import { useAuth } from "../context/AuthContext";

const Settings = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    toast.success("Profile updated successfully");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      toast.error("New passwords do not match");
      return;
    }
    toast.success("Password changed successfully");
    setPasswords({ current: "", next: "", confirm: "" });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account and application preferences
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile */}
        <form onSubmit={handleProfileSubmit} className="card p-6">
          <div className="mb-4 flex items-center gap-2">
            <LuUser className="h-4 w-4 text-brand-600" />
            <h2 className="text-sm font-semibold text-slate-700">Profile</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="label-field">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5">
            Save Changes
          </button>
        </form>

        {/* Change Password */}
        <form onSubmit={handlePasswordSubmit} className="card p-6">
          <div className="mb-4 flex items-center gap-2">
            <LuLock className="h-4 w-4 text-brand-600" />
            <h2 className="text-sm font-semibold text-slate-700">Change Password</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="label-field">Current Password</label>
              <input
                type="password"
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({ ...passwords, current: e.target.value })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">New Password</label>
              <input
                type="password"
                value={passwords.next}
                onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Confirm New Password</label>
              <input
                type="password"
                value={passwords.confirm}
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm: e.target.value })
                }
                className="input-field"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5">
            Update Password
          </button>
        </form>

        {/* App Info */}
        <div className="card p-6">
          <div className="mb-4 flex items-center gap-2">
            <LuInfo className="h-4 w-4 text-brand-600" />
            <h2 className="text-sm font-semibold text-slate-700">
              Application Information
            </h2>
          </div>
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Application</dt>
              <dd className="font-medium text-slate-700">StockFlow Inventory</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Version</dt>
              <dd className="font-medium text-slate-700">1.0.0</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Stack</dt>
              <dd className="font-medium text-slate-700">MERN</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Settings;
