
"use client";

import { Heart, Share2, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ProductActions() {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: document.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => setIsFavorite(!isFavorite)}
      >
        <Heart
          className={`mr-2 h-4 w-4 ${
            isFavorite ? "fill-red-500 text-red-500" : ""
          }`}
        />
        {isFavorite ? "Saved" : "Save"}
      </Button>

      <Button variant="outline" onClick={handleShare}>
        <Share2 className="mr-2 h-4 w-4" />
        Share
      </Button>

      <Button variant="outline">
        <Flag className="mr-2 h-4 w-4" />
        Report
      </Button>
    </div>
  );
}
