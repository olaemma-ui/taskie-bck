// apps/web/components/complete-profile/DashedDrop.tsx
"use client";

import { useRef, useState } from "react";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../../core/utils/firebaseConfig";

export type DashedDropProps = {
  file?: string | null; // we’ll show uploaded filename
  accept?: string;
  folder: string;
  onUploaded: (url: string, file: File) => void;
};

export default function DashedDrop({ file, onUploaded, accept, folder }: DashedDropProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);

  const handleFileSelect = (selected: File | null) => {
    if (!selected) return;

    setUploading(true);
    const storageRef = ref(storage, `${folder}/${selected.name}`);
    const uploadTask = uploadBytesResumable(storageRef, selected);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const prog = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgress(prog);
      },
      (error) => {
        console.error("Upload failed:", error);
        setUploading(false);
      },
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        onUploaded(url, selected);
        setUploading(false);
        setProgress(0);
      }
    );
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      className="w-full border-2 border-dashed border-[#009FD9] rounded-4xl md:p-14 p-8 
                 flex flex-col items-center justify-center cursor-pointer text-center"
    >
      {/* Icon */}
      <svg width="53" height="40" viewBox="0 0 53 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M28.375 39.625V28.375H35.875L26.5 17.125L17.125 28.375H24.625V39.625H15.25V39.5312C14.935 39.55 14.635 39.625 14.3125 39.625C10.5829 39.625 7.00604 38.1434 4.36881 35.5062C1.73158 32.869 0.25 29.2921 0.25 25.5625C0.25 18.3475 5.70625 12.4675 12.7075 11.6613C13.3214 8.45236 15.0342 5.55766 17.5514 3.47502C20.0687 1.39239 23.2329 0.252003 26.5 0.25C29.7675 0.251806 32.9324 1.39204 35.4502 3.47464C37.9681 5.55723 39.6816 8.45203 40.2963 11.6613C47.2975 12.4675 52.7463 18.3475 52.7463 25.5625C52.7463 29.2921 51.2647 32.869 48.6274 35.5062C45.9902 38.1434 42.4134 39.625 38.6838 39.625C38.3688 39.625 38.065 39.55 37.7463 39.5312V39.625H28.375Z"
          fill="#009FD9"
        />
      </svg>

      <p className="text-sm text-black/80 mt-3">
        Drag or drop file here or <span className="text-[#009FD9] underline">choose file</span>
      </p>
      <p className="text-xs text-[#808080] mt-1">Supports PDF, DOCX, ZIP, Images</p>

      {/* Progress / status */}
      {uploading && (
        <div className="w-full mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-[#009FD9] h-2 rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-[#009FD9] mt-1">{progress}%</p>
        </div>
      )}

      {/* Show selected */}
      {file && !uploading && <div className="text-xs text-black/80 mt-3 text-ellipsis line-clamp-1">Uploaded: {file}</div>}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
