export async function uploadImage(
  imageFile: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("ImgBB API key is missing.");
  }

  const formData = new FormData();
  formData.append("image", imageFile);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
    );

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || !onProgress) return;
      onProgress(Math.min(95, Math.round((event.loaded / event.total) * 95)));
    };

    xhr.onload = () => {
      let result: {
        success?: boolean;
        data?: { url?: string };
        error?: { message?: string };
      };

      try {
        result = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("Image upload failed."));
        return;
      }

      if (
        xhr.status < 200 ||
        xhr.status >= 300 ||
        !result.success ||
        !result.data?.url
      ) {
        reject(new Error(result.error?.message || "Image upload failed."));
        return;
      }

      onProgress?.(100);
      resolve(result.data.url);
    };

    xhr.onerror = () => {
      reject(new Error("Image upload failed. Please check your connection."));
    };

    xhr.onabort = () => {
      reject(new Error("Image upload was cancelled."));
    };

    xhr.send(formData);
  });
}
