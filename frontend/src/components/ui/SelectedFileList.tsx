import FileTextIcon from "../icons/FileText.svg?react";
import TrashIcon from "../icons/Trash.svg?react";
import Button from "../common/Button";

interface UploadedFile {
    id: string;
    name: string;
    size: string;
}

type Props = {
    files: UploadedFile[];
    onRemove: (id: string) => void;
};

export default function SelectedFileList({ files, onRemove }: Props) {
    if (files.length === 0) return null;

    return (
        <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider px-1">
                Selected Files
            </h3>

            <div className="grid gap-3">
                {files.map((file) => (
                    <div
                        key={file.id}
                        className="group flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all animate-in fade-in slide-in-from-bottom-2 duration-300"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 group-hover:border-indigo-100 transition-colors">
                                <FileTextIcon className="w-5 h-5" />
                            </div>

                            <div>
                                <p className="font-medium text-slate-800 line-clamp-1">
                                    {file.name}
                                </p>
                                <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">
                                    {file.size}
                                </p>
                            </div>
                        </div>

                        <Button
                            onClick={() => onRemove(file.id)}
                            variant="ghost"
                            size="sm"
                            title="Remove file"
                        >
                            <TrashIcon className="w-5 h-5" />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}
