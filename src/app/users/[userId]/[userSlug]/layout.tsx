import { avatars, storage } from "@/models/client/config";
import { users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import convertDateToRelativeTime from "@/utils/relativeTime";
import React from "react";
import EditButton from "./EditButton";
import Navbar from "./Navbar";
import { IconClockFilled, IconUserFilled } from "@tabler/icons-react";
import { questionAttachmentBucket } from "@/models/name";

export const dynamic = "force-dynamic";

const Layout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ userId: string; userSlug: string }>;
}) => {
  const { userId } = await params;
  const user = await users.get<UserPrefs>(userId);

  return (
    <div className="container mx-auto space-y-4 px-4 pb-20 pt-32">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="w-40 shrink-0">
          <picture className="block w-full">
            <img
              src={avatars.getInitials(user.name, 200, 200).toString()}
              alt={user.name}
              className="h-40 w-40 rounded-xl object-cover aspect-square"
            />
          </picture>
        </div>
        <div className="w-full">
          <div className="flex items-start justify-between">
            <div className="block space-y-0.5 w-full">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-lg text-gray-500">{user.email}</p>
              {user.prefs?.bio && (
                <p className="text-neutral-300 mt-2 mb-3 text-sm max-w-2xl leading-relaxed italic border-l-2 border-orange-500/50 pl-3">
                  {user.prefs.bio}
                </p>
              )}
              <p className="flex items-center gap-1 text-sm font-bold text-gray-500">
                <IconUserFilled className="w-4 shrink-0" /> Joined{" "}
                {convertDateToRelativeTime(new Date(user.$createdAt))},
              </p>
              <p className="flex items-center gap-1 text-sm text-gray-500">
                <IconClockFilled className="w-4 shrink-0" /> Last activity&nbsp;
                {convertDateToRelativeTime(new Date(user.$updatedAt))}
              </p>
            </div>
            <div className="shrink-0">
              <EditButton />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Navbar />
        <div className="w-full">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
