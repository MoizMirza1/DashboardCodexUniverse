'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { ApiError, apiRequest, uploadImageFile } from '@/lib/api';

export default function ProfilePage() {
  const { user, loading, refreshUser } = useAuth();
  const { theme, setTheme, toggleTheme } = useTheme();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const [pwdMsg, setPwdMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
    if (user) {
      setFullName(user.fullName);
      setAvatarUrl(user.avatarUrl ?? null);
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center text-sm text-[var(--text-muted)]">
        Loading profile...
      </div>
    );
  }

  const backPath =
    user.platformRole === 'SUPER_ADMIN' ||
    user.platformRole === 'STUDIO_ADMIN' ||
    user.platformRole === 'STUDIO_MEMBER'
      ? '/super-admin'
      : user.platformRole === 'COMMUNITY_ADMIN' || user.platformRole === 'COMMUNITY_MEMBER'
      ? '/community'
      : '/erp';

  const initials = (user.fullName || 'CU')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setProfileMsg(null);
    try {
      const category = user.tenant ? 'business_staff' : 'platform_avatar';
      const uploaded = await uploadImageFile(file, category);
      setAvatarUrl(uploaded.url);
      await apiRequest('/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify({ fullName: fullName || user.fullName, avatarUrl: uploaded.url }),
      });
      await refreshUser();
      setProfileMsg({ type: 'ok', text: 'Profile photo updated!' });
    } catch (err) {
      setProfileMsg({
        type: 'err',
        text: err instanceof ApiError ? err.message : 'Photo upload failed',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      await apiRequest('/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify({ fullName, avatarUrl }),
      });
      await refreshUser();
      setProfileMsg({ type: 'ok', text: 'Profile updated successfully.' });
    } catch (err) {
      setProfileMsg({
        type: 'err',
        text: err instanceof ApiError ? err.message : 'Failed to update profile',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMsg(null);
    if (newPassword !== confirmPassword) {
      setPwdMsg({ type: 'err', text: 'New password and confirm password do not match.' });
      return;
    }
    setSavingPwd(true);
    try {
      await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPwdMsg({ type: 'ok', text: 'Password changed successfully.' });
    } catch (err) {
      setPwdMsg({
        type: 'err',
        text: err instanceof ApiError ? err.message : 'Failed to change password',
      });
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--border-main)] bg-[var(--bg-surface)]/85 backdrop-blur-md px-6 lg:px-10 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href={backPath}
              className="px-3.5 py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-lg font-bold tracking-tight hidden sm:block">Account &amp; Profile</h1>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] transition flex items-center gap-2 text-xs font-semibold"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>White</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#1677FF]" />
                <span>Black</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 lg:px-10 py-8 space-y-6 animate-fade-up">
        {/* Profile Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-main)] p-6 sm:p-8 shadow-sm">
          <div className="pointer-events-none absolute -top-20 right-0 w-72 h-72 rounded-full bg-[#1677FF]/15 blur-[90px]" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative group">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={user.fullName}
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-[#1677FF]/40 shadow-md"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-[#1677FF]/15 text-[#1677FF] border-2 border-[#1677FF]/30 flex items-center justify-center text-2xl font-extrabold">
                  {initials}
                </div>
              )}
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                title="Upload profile photo"
                className="absolute -bottom-2 -right-2 p-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] shadow-lg hover:bg-[#0e63db] transition"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-extrabold tracking-tight">{user.fullName}</h2>
                <span className="px-3 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] text-xs font-semibold">
                  {user.tenant ? `${user.tenant.role} · ${user.tenant.name}` : user.platformRole}
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{user.email}</p>
              <div className="text-xs text-[var(--text-muted)] pt-1">
                {uploading ? 'Uploading photo to Cloudinary...' : 'Click camera icon to update avatar'}
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Settings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information Card */}
          <form
            onSubmit={handleSaveProfile}
            className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-6 space-y-5 shadow-sm"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-main)]">
              <div className="w-9 h-9 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold">Personal Information</h3>
                <p className="text-xs text-[var(--text-muted)]">Update your display name and appearance</p>
              </div>
            </div>

            {profileMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  profileMsg.type === 'ok'
                    ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                    : 'bg-red-500/15 text-red-500 border border-red-500/30'
                }`}
              >
                {profileMsg.type === 'ok' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{profileMsg.text}</span>
              </div>
            )}

            <div className="space-y-3.5 text-sm">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Full Name</label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Email Address</label>
                <input
                  disabled
                  value={user.email}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-[var(--text-muted)] cursor-not-allowed"
                />
              </div>

              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Theme Preference</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      theme === 'dark'
                        ? 'border-[#1677FF] bg-[#1677FF]/15 text-[#1677FF]'
                        : 'border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <Moon className="w-4 h-4" /> Matte Black
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      theme === 'light'
                        ? 'border-[#1677FF] bg-[#1677FF]/15 text-[#1677FF]'
                        : 'border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <Sun className="w-4 h-4" /> Clean White
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full py-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] transition shadow-md shadow-[#1677FF]/25"
            >
              {savingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>

          {/* Security & Change Password Card */}
          <form
            onSubmit={handleChangePassword}
            className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-6 space-y-5 shadow-sm"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-main)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold">Password &amp; Security</h3>
                  <p className="text-xs text-[var(--text-muted)]">Keep your account credentials strong</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)]"
                title="Toggle password visibility"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {pwdMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  pwdMsg.type === 'ok'
                    ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                    : 'bg-red-500/15 text-red-500 border border-red-500/30'
                }`}
              >
                {pwdMsg.type === 'ok' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{pwdMsg.text}</span>
              </div>
            )}

            <div className="space-y-3.5 text-sm">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Current Password</label>
                <input
                  required
                  type={showPwd ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--text-muted)]">New Password</label>
                <input
                  required
                  minLength={6}
                  type={showPwd ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--text-muted)]">Confirm New Password</label>
                <input
                  required
                  minLength={6}
                  type={showPwd ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingPwd}
              className="w-full py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-sm font-semibold transition"
            >
              {savingPwd ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Account Metadata Strip */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#1677FF]" />
            <span>Protected by encrypted JWT session &amp; rate-limited authentication</span>
          </div>
          <div>
            Last login: <strong className="text-[var(--text-main)]">{user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'Active now'}</strong>
          </div>
        </div>
      </main>
    </div>
  );
}
