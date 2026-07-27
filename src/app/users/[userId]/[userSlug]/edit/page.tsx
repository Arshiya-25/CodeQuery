"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore, UserPrefs } from "@/store/Auth";
import { account, avatars, storage } from "@/models/client/config";
import { questionAttachmentBucket } from "@/models/name";
import { ID } from "appwrite";
import Link from "next/link";
import slugify from "@/utils/slugify";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};

/**
 * EditProfilePage provides a dedicated client form for updating user profile info.
 * Includes inputs for:
 * 1. Name
 * 2. Email (conditionally requires Current Password to verify)
 * 3. Biography (saved to user prefs)
 * 4. Profile Image (uploaded to storage bucket and path saved in user prefs)
 */
export default function EditProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user, hydrated } = useAuthStore();

  const userId = params.userId as string;
  const userSlug = params.userSlug as string;

  // Form State
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState(""); // required only for email update
  const [bio, setBio] = React.useState("");


  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  // Initialize fields once auth state is hydrated
  React.useEffect(() => {
    if (hydrated && user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setBio(user.prefs?.bio || "");

    }
  }, [user, hydrated]);

  // Auth Guard
  React.useEffect(() => {
    if (hydrated && (!user || user.$id !== userId)) {
      router.push(`/users/${userId}/${userSlug}`);
    }
  }, [user, hydrated, userId, userSlug, router]);

  if (!hydrated || !user || user.$id !== userId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
      </div>
    );
  }



  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // 1. Verify Name update if it changed
      if (name.trim() !== user.name) {
        await account.updateName(name.trim());
      }

      // 2. Verify Email update if it changed (requires current password verification)
      if (email.trim() !== user.email) {
        if (!password) {
          throw new Error("Current Password is required to update your email address.");
        }
        await account.updateEmail(email.trim(), password);
      }

      // 3. Update preferences (bio, reputation)
      const currentPrefs = user.prefs || {};
      const updatedPrefs = {
        ...currentPrefs,
        bio: bio.trim(),
      };

      await account.updatePrefs(updatedPrefs);

      // 5. Retrieve fresh user session details from Appwrite and update global Zustand store state
      const refreshedUser = await account.get<UserPrefs>();
      useAuthStore.setState({ user: refreshedUser });

      setSuccess("Profile updated successfully!");
      // Redirect back to profile view after a short delay, forcing a full page refresh to reload preferences
      setTimeout(() => {
        window.location.href = `/users/${userId}/${slugify(refreshedUser.name)}`;
      }, 1000);
    } catch (err: any) {
      setError(err?.message || "An error occurred while updating profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-xl border border-white/10 bg-neutral-950 p-6 shadow-md md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-neutral-200">Edit Profile</h2>
        <p className="text-xs text-neutral-500">Update your account name, email, bio, and profile image.</p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-500 text-center">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-500 text-center">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name input */}
        <LabelInputContainer>
          <Label htmlFor="name">Display Name</Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
            className="focus:border-orange-500/50"
          />
        </LabelInputContainer>

        {/* Email input */}
        <LabelInputContainer>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            required
            className="focus:border-orange-500/50"
          />
        </LabelInputContainer>

        {/* Password input (only needed for email modifications) */}
        {email.trim() !== user.email && (
          <LabelInputContainer>
            <Label htmlFor="password">Current Password (Required for Email Changes)</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="focus:border-orange-500/50"
            />
          </LabelInputContainer>
        )}

        {/* Bio input */}
        <LabelInputContainer>
          <Label htmlFor="bio">Biography</Label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about your background, graduation year, target roles, or placement goals..."
            rows={4}
            className="w-full rounded-md border border-white/10 bg-neutral-900/60 p-3 text-sm text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
          />
        </LabelInputContainer>



        {/* Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/5">
          <Link href={`/users/${userId}/${userSlug}`} className="w-full sm:w-auto">
            <button
              type="button"
              disabled={loading}
              className="w-full sm:w-auto rounded-xl border border-white/10 hover:bg-white/5 px-6 py-3 font-semibold text-neutral-400 hover:text-white transition-all cursor-pointer text-center text-sm"
            >
              Cancel
            </button>
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-950/20 duration-300 hover:bg-orange-500 hover:shadow-orange-500/20 transition-all cursor-pointer text-sm"
          >
            {loading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
