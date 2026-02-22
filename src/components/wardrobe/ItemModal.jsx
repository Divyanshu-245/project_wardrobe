import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Check } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { cn } from '../../utils/cn';

const CATEGORIES = ['Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Dresses'];
const SEASONS = ['Summer', 'Winter', 'Spring', 'Autumn', 'All Year'];
const OCCASIONS = ['Casual', 'Formal', 'Party', 'Sport', 'Work'];
const COLORS = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Gray', hex: '#6b7280' },
    { name: 'Red', hex: '#ef4444' },
    { name: 'Blue', hex: '#3b82f6' },
    { name: 'Green', hex: '#22c55e' },
    { name: 'Yellow', hex: '#eab308' },
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Purple', hex: '#a855f7' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'Brown', hex: '#78350f' },
    { name: 'Beige', hex: '#f5f5dc' },
    { name: 'Navy', hex: '#000080' },
];

const ItemModal = ({ isOpen, onClose, onSave, editingItem = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: CATEGORIES[0],
        season: SEASONS[4], // All Year default
        occasion: OCCASIONS[0],
        color: '#000000',
        colorName: 'Black',
        image: null
    });
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (editingItem) {
            setFormData({
                name: editingItem.name,
                category: editingItem.category,
                season: editingItem.season,
                occasion: editingItem.occasion,
                color: editingItem.color,
                colorName: editingItem.colorName || 'Color',
                image: editingItem.image
            });
            setPreview(editingItem.image);
        } else {
            // Reset
            setFormData({
                name: '',
                category: CATEGORIES[0],
                season: SEASONS[4],
                occasion: OCCASIONS[0],
                color: '#000000',
                colorName: 'Black',
                image: null
            });
            setPreview(null);
        }
    }, [editingItem, isOpen]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    const handleColorSelect = (c) => {
        setFormData(prev => ({ ...prev, color: c.hex, colorName: c.name }));
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-4"
                    >
                        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col pointer-events-auto">

                            {/* Header */}
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    {editingItem ? 'Edit Item' : 'Add New Item'}
                                </h2>
                                <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                    <X className="w-5 h-5 text-slate-500" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <form id="item-form" onSubmit={handleSubmit} className="space-y-6">

                                    <div className="grid md:grid-cols-2 gap-8">
                                        {/* Left: Image Upload */}
                                        <div className="space-y-4">
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Item Image</label>
                                            <div className="relative aspect-[4/5] bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors overflow-hidden group">
                                                {preview ? (
                                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                                                        <Upload className="w-8 h-8 mb-2" />
                                                        <span className="text-sm">Click to upload</span>
                                                    </div>
                                                )}
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                />
                                                {preview && (
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-medium">
                                                        Change Image
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Right: Details form */}
                                        <div className="space-y-5">
                                            <Input
                                                label="Item Name"
                                                placeholder="e.g. Navy Blue Blazer"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                required
                                            />

                                            <div className="space-y-1">
                                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Category</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {CATEGORIES.map(cat => (
                                                        <button
                                                            type="button"
                                                            key={cat}
                                                            onClick={() => setFormData({ ...formData, category: cat })}
                                                            className={cn(
                                                                "px-3 py-2 text-sm rounded-lg border text-left transition-all",
                                                                formData.category === cat
                                                                    ? "bg-primary-50 border-primary-500 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
                                                                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400"
                                                            )}
                                                        >
                                                            {cat}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Season</label>
                                                    <select
                                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                                        value={formData.season}
                                                        onChange={e => setFormData({ ...formData, season: e.target.value })}
                                                    >
                                                        {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Occasion</label>
                                                    <select
                                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                                        value={formData.occasion}
                                                        onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                                                    >
                                                        {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Color: <span className="text-slate-500 font-normal">{formData.colorName}</span></label>
                                                <div className="flex flex-wrap gap-2">
                                                    {COLORS.map(c => (
                                                        <button
                                                            type="button"
                                                            key={c.name}
                                                            onClick={() => handleColorSelect(c)}
                                                            className={cn(
                                                                "w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 shadow-sm transition-transform hover:scale-110 relative",
                                                                formData.color === c.hex && "ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-slate-900"
                                                            )}
                                                            style={{ backgroundColor: c.hex }}
                                                            title={c.name}
                                                        >
                                                            {formData.color === c.hex && (
                                                                <Check className={cn("w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", c.name === 'White' || c.name === 'Beige' || c.name === 'Yellow' ? 'text-black' : 'text-white')} />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </form>
                            </div>

                            {/* Footer */}
                            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-800/50">
                                <Button variant="ghost" onClick={onClose}>Cancel</Button>
                                <Button type="submit" form="item-form">
                                    {editingItem ? 'Save Changes' : 'Add to Wardrobe'}
                                </Button>
                            </div>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ItemModal;
