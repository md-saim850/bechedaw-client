export type CreateListingImageStatus =
  | "pending"
  | "uploading"
  | "uploaded"
  | "error";

export interface CreateListingImage {
  id: string;
  file: File;
  previewUrl: string;
  status: CreateListingImageStatus;
  progress: number;
  url?: string;
  error?: string;
}
