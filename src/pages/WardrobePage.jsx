import React, { useState, useMemo } from 'react';
import { useWardrobe } from '../context/WardrobeCtx';
import ItemCard from '../components/wardrobe/ItemCard';
import ItemModal from '../components/wardrobe/ItemModal';
import Button from '../components/ui/Button';
import { Plus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Shoes', 'Outerwear', 'Accessories', 'Dresses'];
const SEASONS = ['All', 'Summer', 'Winter', 'Spring', 'Autumn', 'All Year'];

const WardrobePage = () => {
    const { items, addItem, updateItem, deleteItem } = useWardrobe();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Filters
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [seasonFilter, setSeasonFilter] = useState('All');

    const filteredItems = useMemo(() => {
        return items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.colorName?.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
            const matchesSeason = seasonFilter === 'All' || item.season === seasonFilter || item.season === 'All Year';
            return matchesSearch && matchesCategory && matchesSeason;
        });
    }, [items, search, categoryFilter, seasonFilter]);

    const handleSave = (itemData) => {
        if (editingItem) {
            updateItem(editingItem.id, itemData);
        } else {
            addItem(itemData);
        }
    };

    const openEdit = (item) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const openAdd = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Wardrobe</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your digital collection.</p>
                </div>
                <Button onClick={openAdd} className="shadow-primary-500/30">
                    <Plus className="w-5 h-5 mr-2" />
                    Add Item
                </Button>
            </div>

            {/* Filters Bar */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 flex-wrap">
                <div className="relative flex-1 min-w-[250px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none text-slate-900 dark:text-white placeholder:text-slate-500"
                        placeholder="Search by name, color..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 flex-wrap">
                    <select
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                        className="px-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-xl text-sm border-none focus:ring-2 focus:ring-primary-500/20 outline-none dark:text-white cursor-pointer"
                    >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>

                    <select
                        value={seasonFilter}
                        onChange={e => setSeasonFilter(e.target.value)}
                        className="px-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-xl text-sm border-none focus:ring-2 focus:ring-primary-500/20 outline-none dark:text-white cursor-pointer"
                    >
                        {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            {/* Grid */}
            {filteredItems.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white">No items found</h3>
                    <p className="text-slate-500 max-w-xs mx-auto mt-2">Try adjusting your filters or add some new clothes to your wardrobe.</p>
                    <div className="mt-6">
                        <Button variant="secondary" onClick={openAdd}>Add First Item</Button>
                    </div>
                </div>
            ) : (
                <motion.div
                    layout
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                >
                    <AnimatePresence>
                        {filteredItems.map(item => (
                            <ItemCard
                                key={item.id}
                                item={item}
                                onEdit={openEdit}
                                onDelete={deleteItem}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}

            <ItemModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                editingItem={editingItem}
            />
        </div>
    );
};

export default WardrobePage;
