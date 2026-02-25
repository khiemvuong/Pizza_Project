'use client';

import React, { useState, useRef, useEffect } from 'react';
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import imageCompression from 'browser-image-compression';
import Modal from '@/shared/components/ui/Modal';
import { Upload, X, Crop as CropIcon, Image as ImageIcon, Trash } from 'lucide-react';
import Image from 'next/image';

interface ImagePickerProps {
  initialImage?: string;
  onImageChange: (file: File | null) => void;
  aspectRatio?: number; // default 1 for square (Pizza)
}

function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export default function ImagePicker({
  initialImage,
  onImageChange,
  aspectRatio = 1,
}: ImagePickerProps) {
  const [imgSrc, setImgSrc] = useState('');
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialImage || null);
  const [isProcessing, setIsProcessing] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update preview if initialImage changes
  useEffect(() => {
    if (initialImage && !previewUrl && !imgSrc) {
      setPreviewUrl(initialImage);
    }
  }, [initialImage, previewUrl, imgSrc]);

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCrop(undefined); // Reset crop
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImgSrc(reader.result?.toString() || '');
        setIsModalOpen(true);
      });
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    setCrop(centerAspectCrop(width, height, aspectRatio));
  };

  const getCroppedImg = async (image: HTMLImageElement, crop: PixelCrop): Promise<File> => {
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    
    // Set actual size in memory (scaled to account for extra pixel density)
    canvas.width = crop.width * scaleX;
    canvas.height = crop.height * scaleY;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No 2d context');

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width * scaleX,
      crop.height * scaleY
    );

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Canvas is empty'));
          return;
        }
        const file = new File([blob], `cropped-${Date.now()}.jpg`, { type: 'image/jpeg' });
        resolve(file);
      }, 'image/jpeg', 0.95);
    });
  };

  const handleApplyCrop = async () => {
    if (!completedCrop || !imgRef.current) return;
    setIsProcessing(true);

    try {
      // 1. Crop image
      const croppedFile = await getCroppedImg(imgRef.current, completedCrop);
      
      // 2. Compress image for optimal upload
      const compressedFile = await imageCompression(croppedFile, {
        maxSizeMB: 1, // Max 1MB
        maxWidthOrHeight: 1024,
        useWebWorker: true,
      });

      // 3. Create local preview URL
      const compressedPreviewUrl = URL.createObjectURL(compressedFile);
      setPreviewUrl(compressedPreviewUrl);
      
      // 4. Pass down to parent
      onImageChange(compressedFile);
      
      setIsModalOpen(false);
      setImgSrc('');
    } catch (error) {
      console.error('Error applying crop:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setImgSrc('');
    onImageChange(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={onSelectFile}
        className="hidden"
      />

      {previewUrl ? (
        <div className="relative group rounded-xl overflow-hidden border border-charcoal/10 aspect-square w-full sm:w-48 bg-cream">
          <Image 
            src={previewUrl} 
            alt="Preview" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-sans tracking-wide transition-colors flex items-center gap-1.5"
            >
              <ImageIcon className="w-3.5 h-3.5" /> Change
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="bg-red-500/80 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-sans tracking-wide transition-colors flex items-center gap-1.5"
            >
              <Trash className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full sm:w-48 aspect-square rounded-xl border-2 border-dashed border-charcoal/20 bg-charcoal/2 hover:bg-gold/5 hover:border-gold/40 transition-all flex flex-col items-center justify-center gap-3 group"
        >
          <div className="p-3 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform text-charcoal/40 group-hover:text-gold">
            <Upload className="w-5 h-5" />
          </div>
          <span className="font-sans text-xs tracking-widest uppercase text-charcoal/50 group-hover:text-gold">Select Image</span>
        </button>
      )}

      {/* Crop Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setImgSrc('');
        }} 
        title="Crop Image"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-6">
          <div className="bg-charcoal/5 rounded-xl border border-charcoal/10 overflow-hidden flex items-center justify-center py-4 px-2 max-h-[60vh]">
            {imgSrc && (
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={aspectRatio}
                className="max-h-[55vh]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={imgRef}
                  alt="Crop me"
                  src={imgSrc}
                  onLoad={onImageLoad}
                  className="max-h-[55vh] object-contain"
                />
              </ReactCrop>
            )}
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setImgSrc('');
              }}
              className="px-5 py-2.5 font-sans text-sm tracking-widest uppercase text-charcoal/60 hover:text-charcoal transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApplyCrop}
              disabled={!completedCrop || isProcessing}
              className="flex items-center gap-2 px-6 py-2.5 bg-charcoal text-cream rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors disabled:opacity-60"
            >
              {isProcessing ? 'Processing...' : (
                <>
                  <CropIcon className="w-4 h-4" /> Apply Crop
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
