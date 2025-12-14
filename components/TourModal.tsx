"use client";
import { useState, useEffect, useRef } from 'react';
import { X, Save, Upload, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Tour {
    id?: number;
    name: string;
    location: string;
    duration: string;
    maxPeople: number;
    price: number;
    image: string;
    description: string;
    rating: number;
    highlights: string[];
    available: boolean;
}

interface TourModalProps {
    tour: Tour | null;
    isEdit: boolean;
    onClose: () => void;
    onSave: (tour: any) => void;
}

export function TourModal({ tour, isEdit, onClose, onSave }: TourModalProps) {
    const fileInputRef = useRef<HTMLInputElement>(null); // Reference to hidden input
    const [previewUrl, setPreviewUrl] = useState('');

    const [formData, setFormData] = useState<Partial<Tour>>({
        name: '',
        location: '',
        duration: '',
        maxPeople: 1,
        price: 0,
        image: '',
        description: '',
        rating: 5.0,
        highlights: [],
        available: true
    });

    useEffect(() => {
        if (tour) {
            setFormData(tour);
            setPreviewUrl(tour.image);
        }
    }, [tour]);

    // 📸 HANDLE IMAGE UPLOAD
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Create a fake local URL for the file to show it immediately
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
            setFormData({ ...formData, image: objectUrl });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
            >
                <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-900">
                        {isEdit ? 'Edit Tour' : 'Add New Tour'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">

                    {/* IMAGE UPLOAD SECTION */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Tour Image</label>

                        {/* Clickable Area */}
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="relative h-48 w-full rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden group"
                        >
                            {previewUrl ? (
                                <>
                                    <Image
                                        src={previewUrl}
                                        alt="Preview"
                                        fill
                                        className="object-cover transition-opacity group-hover:opacity-75"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                                            <Upload size={16} /> Change Image
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center p-4">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <ImageIcon size={24} />
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">Click to upload image</p>
                                    <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF</p>
                                </div>
                            )}
                        </div>

                        {/* Hidden Input */}
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </div>

                    {/* REST OF THE FORM */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tour Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                            <input
                                type="text"
                                required
                                placeholder="e.g. 5 days"
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.duration}
                                onChange={e => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Max People</label>
                            <input
                                type="number"
                                required
                                min="1"
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.maxPeople}
                                onChange={e => setFormData({ ...formData, maxPeople: Number(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            rows={3}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3 flex-shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                        >
                            <Save size={18} />
                            Save Tour
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}