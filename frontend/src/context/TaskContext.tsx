import { createContext, useContext, useState, useEffect } from "react";
import { useSocket } from "../hooks/useSocket";

export type UploadJob = {
  id: string;
  name: string;
  progress: number;
  status: "uploading" | "completed" | "error";
};

type TaskContextType = {
  jobs: UploadJob[];
  startUpload: (file: { id: string; name: string }) => void;
  removeJob: (id: string) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const socket = useSocket();
  const [jobs, setJobs] = useState<UploadJob[]>([]);

  useEffect(() => {
    const handleProgress = (data: UploadJob) => {
      setJobs((prev) => {
        const exists = prev.find((j) => j.id === data.id);
        if (exists) {
          return prev.map((j) => (j.id === data.id ? { ...j, ...data } : j));
        }
        return [...prev, data];
      });
    };

    socket.on("upload-progress", handleProgress);

    return () => {
      socket.off("upload-progress", handleProgress);
    };
  }, [socket]);

  const startUpload = (file: { id: string; name: string }) => {
    const newJob: UploadJob = { ...file, progress: 0, status: "uploading" };
    setJobs((prev) => [...prev, newJob]);
    socket.emit("start-upload", file);
  };

  const removeJob = (id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  return (
    <TaskContext.Provider value={{ jobs, startUpload, removeJob }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};
