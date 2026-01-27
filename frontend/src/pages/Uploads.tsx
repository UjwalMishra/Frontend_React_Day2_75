import { useState, useRef, useCallback } from "react";
import { useTasks } from "../context/TaskContext";
import CloudUploadIcon from "../components/icons/CloudUpload.svg?react";
import Button from "../components/common/Button";
import SelectedFileList from "../components/ui/SelectedFileList";


interface UploadedFile {
  id: string;
  file: File;
  name: string;
  size: string;
}

export default function Uploads() {
  const { startUpload } = useTasks();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFiles = useCallback((incomingFiles: FileList | File[]) => {
    const newFiles: UploadedFile[] = Array.from(incomingFiles).map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      name: file.name,
      size: formatFileSize(file.size),
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUploadAll = () => {
    files.forEach((file) => {
      startUpload({ id: file.id, name: file.name });
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Upload Center</h1>
          <p className="text-slate-500 mt-2">Manage your files with drag and drop simplicity.</p>
        </div>
        {files.length > 0 && (
          <Button
            onClick={handleUploadAll}
            variant="primary"
            size="lg"
          >
            Upload ({files.length})
          </Button>
        )}
      </div>

      {/* Dropzone */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-12 transition-all duration-300 flex flex-col items-center justify-center space-y-4 ${isDragging
          ? "border-indigo-500 bg-indigo-50/50 scale-[1.01]"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
          }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          multiple
          className="hidden"
        />

        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300 ${isDragging ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-500"
          }`}>
          <CloudUploadIcon className="w-8 h-8" />
        </div>

        <div className="text-center">
          <p className="text-lg font-semibold text-slate-700">
            {isDragging ? "Drop your files here" : "Drag & drop files here"}
          </p>
          <p className="text-sm text-slate-500 mt-1">or click to browse from your computer</p>
        </div>
      </div>

      {/* File List */}
      <SelectedFileList
        files={files}
        onRemove={removeFile}
      />

    </div>
  );
}
