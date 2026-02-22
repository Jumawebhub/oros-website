
import React, { useState } from 'react';
import { Camera, X, Upload } from 'lucide-react';
import { Button } from '../ui/button';

interface ImageUploadProps {
  onImagesChange: (images: File[]) => void;
  maxImages?: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  onImagesChange, 
  maxImages = 3 
}) => {
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const remainingSlots = maxImages - selectedImages.length;
    const newFiles = files.slice(0, remainingSlots);

    if (newFiles.length > 0) {
      const updatedImages = [...selectedImages, ...newFiles];
      setSelectedImages(updatedImages);
      onImagesChange(updatedImages);

      // Create preview URLs
      const newUrls = newFiles.map(file => URL.createObjectURL(file));
      setPreviewUrls(prev => [...prev, ...newUrls]);
    }
  };

  const removeImage = (index: number) => {
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    const updatedUrls = previewUrls.filter((_, i) => i !== index);
    
    // Revoke the URL to prevent memory leaks
    URL.revokeObjectURL(previewUrls[index]);
    
    setSelectedImages(updatedImages);
    setPreviewUrls(updatedUrls);
    onImagesChange(updatedImages);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">Upload Laundry Photos</h4>
        <span className="text-sm text-gray-500">
          {selectedImages.length}/{maxImages} photos
        </span>
      </div>

      {/* Upload Button */}
      {selectedImages.length < maxImages && (
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-emerald-500 transition-colors"
          >
            <Camera className="h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
              Take photos of your laundry basket
            </p>
            <p className="text-xs text-gray-500 mt-1">
              JPG, PNG up to 10MB each
            </p>
          </label>
        </div>
      )}

      {/* Image Previews */}
      {previewUrls.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {previewUrls.map((url, index) => (
            <div key={index} className="relative group">
              <img
                src={url}
                alt={`Laundry ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg border"
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500">
        💡 Tip: Clear photos help us provide better service and accurate pricing
      </p>
    </div>
  );
};

export default ImageUpload;
