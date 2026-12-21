"use client";

import { ProfileImageUpload } from "@/components/dashboard/user/profile/ProfileImageUpload";

type SellerProfileImageProps = React.ComponentProps<typeof ProfileImageUpload>;

/**
 * Reuses the existing ImgBB-backed profile image uploader (preview, file
 * validation, progress bar and remove/replace handling).
 */
export function SellerProfileImage(props: SellerProfileImageProps) {
  return <ProfileImageUpload {...props} />;
}
