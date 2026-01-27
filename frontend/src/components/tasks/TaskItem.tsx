import type { UploadJob } from "../../context/TaskContext";
import XMarkIcon from "../icons/XMark.svg?react";
import Button from "../common/Button";

interface TaskItemProps {
  job: UploadJob;
  onRemove: (id: string) => void;
}

export const TaskItem = ({ job, onRemove }: TaskItemProps) => {
  return (
    <div className="p-3 bg-gray-50 rounded-lg group border border-transparent hover:border-indigo-100 transition-all">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{job.name}</p>
          <p className="text-xs text-gray-500 capitalize">{job.status}</p>
        </div>
        {job.status === "completed" && (
          <Button
            onClick={() => onRemove(job.id)}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-rose-500 hover:bg-rose-50"
          >
            <XMarkIcon className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="relative pt-1">
        <div className="flex mb-1 items-center justify-between">
          <div>
            <span className="text-xs font-semibold inline-block text-indigo-600">
              {job.progress}%
            </span>
          </div>
        </div>
        <div className="overflow-hidden h-1.5 text-xs flex rounded bg-indigo-100">
          <div
            style={{ width: `${job.progress}%` }}
            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ${job.status === "completed" ? "bg-green-500" : "bg-indigo-600"
              }`}
          ></div>
        </div>
      </div>
    </div>
  );
};
