import React from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Calendar, Tag } from 'lucide-react';
import { cn } from '../../utils/cn';

const ItemCard = ({ item, onEdit, onDelete }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -4 }}
            className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary-900/5 border border-slate-100 dark:border-slate-700 transition-all duration-300 flex flex-col"
        >
            {/* Image Container */}
            <div className="relative aspect-[4/5] bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img
                    src={item.image || 'https://placehold.co/400x500/e2e8f0/94a3b8?text=No+Image'}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                    <button
                        onClick={() => onEdit(item)}
                        className="p-3 bg-white text-primary-600 rounded-full hover:bg-primary-50 transform hover:scale-110 transition-all shadow-lg"
                        title="Edit Item"
                    >
                        <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => onDelete(item.id)}
                        className="p-3 bg-white text-red-500 rounded-full hover:bg-red-50 transform hover:scale-110 transition-all shadow-lg"
                        title="Delete Item"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>

                {/* Category / Occasion Tag */}
                <div className="absolute top-3 left-3 flex flex-col items-start gap-1">
                    <span className="px-2.5 py-1 text-xs font-semibold bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-lg shadow-sm text-slate-700 dark:text-slate-200">
                        {item.category}
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-slate-900 dark:text-white truncate text-lg mb-1">{item.name}</h3>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded-md">
                        <div className="w-2.5 h-2.5 rounded-full border border-slate-200 dark:border-slate-600" style={{ backgroundColor: item.color }} />
                        <span className="capitalize">{item.colorName || 'Color'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded-md">
                        <Calendar className="w-3 h-3" />
                        <span>{item.season}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded-md">
                        <Tag className="w-3 h-3" />
                        <span>{item.occasion}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ItemCard;
