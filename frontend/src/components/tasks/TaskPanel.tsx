import { useState } from "react";
import { useTasks } from "../../context/TaskContext";
import { TaskItem } from "./TaskItem";
import ChevronDownIcon from "../icons/ChevronDown.svg?react";
import ChevronUpIcon from "../icons/ChevronUp.svg?react";
import Button from "../common/Button";

export const TaskPanel = () => {
  const { jobs, removeJob } = useTasks();
  const [isOpen, setIsOpen] = useState(true);

  if (jobs.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 max-w-[calc(100vw-3rem)]">
      {/* Header */}
      <div
        className="bg-indigo-600 text-white p-3 rounded-t-xl flex justify-between items-center cursor-pointer shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="font-semibold text-sm">Active Tasks ({jobs.length})</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20 p-1"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          {isOpen ? (
            <ChevronDownIcon className="h-4 w-4" />
          ) : (
            <ChevronUpIcon className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Content */}
      {isOpen && (
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl shadow-2xl max-h-96 overflow-y-auto custom-scrollbar">
          <div className="p-2 space-y-2">
            {jobs.map((job) => (
              <TaskItem key={job.id} job={job} onRemove={removeJob} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
