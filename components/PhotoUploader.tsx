"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Upload, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

interface Photo {
  publicId: string;
  url: string;
  isCover: boolean;
  position: number;
}

interface PhotoUploaderProps {
  photos: Photo[];
  onChange: (photos: Photo[]) => void;
  maxPhotos?: number;
}

export function PhotoUploader({ photos, onChange, maxPhotos = 20 }: PhotoUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (photos.length + files.length > maxPhotos) {
      toast({
        title: "Too many photos",
        description: `Maximum ${maxPhotos} photos allowed`,
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      const newPhotos = [...photos];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (response.ok) {
          const newPhoto: Photo = {
            publicId: data.publicId,
            url: data.url,
            isCover: newPhotos.length === 0, // First photo is cover by default
            position: newPhotos.length,
          };

          newPhotos.push(newPhoto);
        }
      }

      onChange(newPhotos);

      toast({
        title: "Success",
        description: `${files.length} photo(s) uploaded`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload photos",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    // If we removed the cover, make first photo the new cover
    if (photos[index].isCover && newPhotos.length > 0) {
      newPhotos[0].isCover = true;
    }
    onChange(newPhotos);
  };

  const setCover = (index: number) => {
    const newPhotos = photos.map((photo, i) => ({
      ...photo,
      isCover: i === index,
    }));
    onChange(newPhotos);
  };

  const movePhoto = (fromIndex: number, toIndex: number) => {
    const newPhotos = [...photos];
    const [moved] = newPhotos.splice(fromIndex, 1);
    newPhotos.splice(toIndex, 0, moved);

    // Update positions
    const updatedPhotos = newPhotos.map((photo, i) => ({
      ...photo,
      position: i,
    }));

    onChange(updatedPhotos);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {photos.length} / {maxPhotos} photos
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => document.getElementById("photo-upload")?.click()}
          disabled={isUploading || photos.length >= maxPhotos}
        >
          <Upload className="mr-2 h-4 w-4" />
          {isUploading ? "Uploading..." : "Upload Photos"}
        </Button>
        <input
          id="photo-upload"
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
          disabled={isUploading}
        />
      </div>

      {photos.length === 0 ? (
        <Card className="flex h-48 items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
            <Upload className="mx-auto mb-2 h-8 w-8" />
            <p>No photos uploaded yet</p>
            <p className="text-xs">Click Upload Photos to add images</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <Card key={photo.publicId} className="group relative overflow-hidden">
              <div className="relative aspect-video">
                <Image
                  src={photo.url}
                  alt={`Photo ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
                {photo.isCover && (
                  <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-primary px-2 py-1 text-xs text-primary-foreground">
                    <Star className="h-3 w-3 fill-current" />
                    Cover
                  </div>
                )}
                <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  {!photo.isCover && (
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8"
                      onClick={() => setCover(index)}
                      title="Set as cover"
                    >
                      <Star className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8"
                    onClick={() => removePhoto(index)}
                    title="Remove photo"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-center gap-1 border-t p-2">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => index > 0 && movePhoto(index, index - 1)}
                  disabled={index === 0}
                  className="h-6 px-2"
                >
                  ←
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => index < photos.length - 1 && movePhoto(index, index + 1)}
                  disabled={index === photos.length - 1}
                  className="h-6 px-2"
                >
                  →
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
