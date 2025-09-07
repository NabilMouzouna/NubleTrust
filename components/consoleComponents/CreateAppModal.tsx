import { useState } from "react";
import { X } from "lucide-react";

type CreateAppModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export function CreateAppModal({ isOpen, onClose }: CreateAppModalProps) {
    const [appName, setAppName] = useState("");
    const [description, setDescription] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: handle form submission
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-white rounded-md shadow-lg p-6 min-w-[320px] relative" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <X className="w-5 h-5" cursor="pointer"/>
                </button>
                <h2 className="text-xl font-semibold mb-4">Create New Application</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="appName" className="block font-medium mb-1">
                            App Name
                        </label>
                        <input
                            id="appName"
                            type="text"
                            required
                            className="w-full border border-gray-300 rounded px-3 py-2"
                            value={appName}
                            onChange={e => setAppName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="description" className="block font-medium mb-1">
                            Description
                        </label>
                        <input
                            id="description"
                            type="text"
                            className="w-full border border-gray-300 rounded px-3 py-2"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                        <button
                            type="button"
                            className="text-sm text-white px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-primary text-sm text-white "
                        >
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}