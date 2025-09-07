'use client';
import { X } from "lucide-react";

type CreateAppModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export function CreateAppModal({ isOpen, onClose }: CreateAppModalProps) {

    return (
        <div className={`fixed inset-0 bg-black/65 flex items-center justify-center z-50 ${isOpen ? '' : 'hidden'}`} onClick={onClose}>
            <div className="bg-background rounded-md shadow-lg p-6 min-w-[320px] relative" onClick={e => e.stopPropagation()}>
                <button
                    type="button"
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <X className="w-5 h-5" cursor="pointer"/>
                </button>
                <h2 className="text-xl font-semibold mb-4">Create New Application</h2>
                <form className="space-y-4" >
                    <div>
                        <label htmlFor="appName" className="block font-medium mb-1">
                            App Name
                        </label>
                        <input
                            id="appName"
                            name="name"
                            type="text"
                            required
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="description" className="block font-medium mb-1">
                            Description
                        </label>
                        <input
                            id="description"
                            name="description"
                            type="text"
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                        <button
                            type="button"
                            className="text-sm text-white px-4 py-2 rounded bg-secondary cursor-pointer"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-primary text-sm text-white cursor-pointer"
                        >
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}