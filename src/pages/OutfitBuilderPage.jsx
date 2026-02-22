import React, { useState } from 'react';
import { useWardrobe } from '../context/WardrobeCtx';
import Button from '../components/ui/Button';
import { Shuffle, Save, RotateCcw, X, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import ItemCard from '../components/wardrobe/ItemCard';

const OUTFIT_SLOTS = ['Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories'];

const OutfitBuilderPage = () => {
    const { items, addOutfit, outfits, deleteOutfit } = useWardrobe();
    const [currentOutfit, setCurrentOutfit] = useState({});
    const [outfitName, setOutfitName] = useState('');
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [activeSlot, setActiveSlot] = useState(null);

    const handleSelectSlot = (slot) => {
        setActiveSlot(slot);
        setIsSelectorOpen(true);
    };

    const handleSelectItem = (item) => {
        setCurrentOutfit(prev => ({ ...prev, [activeSlot]: item }));
        setIsSelectorOpen(false);
    };

    const handleRemoveItem = (slot) => {
        const newOutfit = { ...currentOutfit };
        delete newOutfit[slot];
        setCurrentOutfit(newOutfit);
    };

    const handleRandomize = () => {
        const newOutfit = {};
        OUTFIT_SLOTS.forEach(slot => {
            const slotItems = items.filter(i => i.category === slot);
            if (slotItems.length > 0) {
                const randomItem = slotItems[Math.floor(Math.random() * slotItems.length)];
                newOutfit[slot] = randomItem;
            }
        });
        setCurrentOutfit(newOutfit);
    };

    const handleReset = () => {
        setCurrentOutfit({});
        setOutfitName('');
    };

    const handleSaveOutfit = () => {
        if (Object.keys(currentOutfit).length === 0) return;

        const outfitData = {
            name: outfitName || `Outfit #${outfits.length + 1}`,
            items: currentOutfit, // Store the full items or just IDs? Storing full items prevents sync issues if item deleted but uses more space. For MVP store items.
        };
        addOutfit(outfitData);
        handleReset();
    };

    // Filter items for the active slot
    const availableItems = activeSlot
        ? items.filter(i => i.category === activeSlot)
        : [];

    return (
        <div className="max-w-7xl mx-auto pb-20 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Outfit Builder</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Mix and match to create your perfect look.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={handleReset} title="Reset">
                        <RotateCcw className="w-4 h-4 mr-2" /> Reset
                    </Button>
                    <Button variant="secondary" onClick={handleRandomize} title="Randomize">
                        <Shuffle className="w-4 h-4 mr-2" /> Shuffle
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Visualizer Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm min-h-[500px]">
                        {/* Interactive Slots */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {OUTFIT_SLOTS.map(slot => (
                                <div key={slot} className={cn("flex flex-col gap-2", slot === 'Outerwear' || slot === 'Accessories' ? 'col-span-1' : 'col-span-1')}>
                                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">{slot}</h3>

                                    {currentOutfit[slot] ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-md"
                                        >
                                            <img src={currentOutfit[slot].image} alt={slot} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <button onClick={() => handleRemoveItem(slot)} className="p-2 bg-white text-red-500 rounded-full">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <div className="absolute bottom-2 left-2 right-2 bg-white/90 dark:bg-slate-800/90 p-2 rounded-lg backdrop-blur-sm text-xs truncate">
                                                {currentOutfit[slot].name}
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <button
                                            onClick={() => handleSelectSlot(slot)}
                                            className="aspect-[3/4] rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 hover:border-primary-400 hover:text-primary-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all gap-2"
                                        >
                                            <Plus className="w-8 h-8" />
                                            <span className="text-sm font-medium">Add {slot}</span>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Controls / Saved Outfits */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">Save Outfit</h3>
                        <div className="space-y-4">
                            <input
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none dark:bg-slate-900 dark:border-slate-800 dark:text-white"
                                placeholder="Name this outfit (e.g. Summer Date)"
                                value={outfitName}
                                onChange={e => setOutfitName(e.target.value)}
                            />
                            <Button
                                className="w-full"
                                onClick={handleSaveOutfit}
                                disabled={Object.keys(currentOutfit).length === 0}
                            >
                                <Save className="w-4 h-4 mr-2" /> Save to Collection
                            </Button>
                        </div>
                    </div>

                    {/* Simple List (Expandable later) */}
                    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">Recent Outfits</h3>
                        {outfits.length === 0 ? (
                            <p className="text-slate-500 text-sm">No saved outfits yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {outfits.slice(0, 3).map(outfit => (
                                    <div key={outfit.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors cursor-pointer group">
                                        <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden relative grid grid-cols-2 gap-px">
                                            {/* Mini preview */}
                                            {Object.values(outfit.items).slice(0, 4).map((item, idx) => (
                                                <img key={idx} src={item.image} className="w-full h-full object-cover" />
                                            ))}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm text-slate-900 dark:text-white truncate">{outfit.name}</p>
                                            <p className="text-xs text-slate-500">{Object.keys(outfit.items).length} items</p>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteOutfit(outfit.id);
                                            }}
                                            className="opacity-0 group-hover:opacity-100 p-2 text-red-500"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {outfits.length > 3 && (
                            <Button variant="ghost" className="w-full mt-2 text-xs">View All</Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Selection Modal (Simplified) */}
            <AnimatePresence>
                {isSelectorOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4"
                        onClick={() => setIsSelectorOpen(false)}
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[80vh] rounded-3xl flex flex-col overflow-hidden"
                        >
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <h3 className="font-bold text-lg">Select {activeSlot}</h3>
                                <button onClick={() => setIsSelectorOpen(false)}><X /></button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                                {availableItems.length === 0 ? (
                                    <div className="col-span-full py-10 text-center text-slate-500">
                                        No items found in {activeSlot}. Add some to your wardrobe first!
                                    </div>
                                ) : (
                                    availableItems.map(item => (
                                        <div
                                            key={item.id}
                                            onClick={() => handleSelectItem(item)}
                                            className="cursor-pointer hover:opacity-80 transition-opacity"
                                        >
                                            <ItemCard item={item} onEdit={() => { }} onDelete={() => { }} />
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default OutfitBuilderPage;
