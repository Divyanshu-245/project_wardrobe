import React from 'react';
import { useWardrobe } from '../context/WardrobeCtx';
import { Shirt, Layers, Palette, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, color, subtext }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-start justify-between">
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{value}</h3>
            {subtext && <p className="text-xs text-slate-400 mt-2">{subtext}</p>}
        </div>
        <div className={`p-4 rounded-xl ${color}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>
    </div>
);

const DashboardPage = () => {
    const { items, outfits } = useWardrobe();

    // Calculate Stats
    const totalItems = items.length;
    const totalOutfits = outfits.length;

    const categoryCount = items.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    }, {});

    // Find most popular category
    const topCategory = Object.keys(categoryCount).reduce((a, b) => categoryCount[a] > categoryCount[b] ? a : b, 'None');

    // Find most popular color
    const colorCount = items.reduce((acc, item) => {
        acc[item.colorName] = (acc[item.colorName] || 0) + 1;
        return acc;
    }, {});
    const topColor = Object.keys(colorCount).reduce((a, b) => colorCount[a] > colorCount[b] ? a : b, 'None');


    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1"> Overview of your digital closet.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Items"
                    value={totalItems}
                    icon={Shirt}
                    color="bg-blue-500 scale-100" // Simple color handling, gradient could be better
                />
                <StatCard
                    title="Total Outfits"
                    value={totalOutfits}
                    icon={Layers}
                    color="bg-purple-500"
                />
                <StatCard
                    title="Top Category"
                    value={topCategory}
                    icon={Calendar}
                    color="bg-amber-500"
                />
                <StatCard
                    title="Favorite Color"
                    value={topColor}
                    icon={Palette}
                    color="bg-pink-500"
                />
            </div>

            {/* Quick Links / Content */}
            <div className="grid md:grid-cols-2 gap-8">
                {/* Recent Items */}
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Recent Additions</h3>
                        <Link to="/wardrobe" className="text-sm text-primary-600 font-medium hover:underline">View All</Link>
                    </div>
                    {items.length === 0 ? (
                        <div className="text-center py-10 text-slate-500 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                            No items yet.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {items.slice(0, 4).map(item => (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-900 dark:text-white">{item.name}</h4>
                                        <p className="text-xs text-slate-500">{item.category} • {item.season}</p>
                                    </div>
                                    <div className="ml-auto w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Category Breakdown (Simple list for now) */}
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">Category Breakdown</h3>
                    {items.length === 0 ? (
                        <div className="text-center py-10 text-slate-500 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                            Add items to see stats.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {Object.entries(categoryCount).map(([category, count]) => (
                                <div key={category} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">{category}</span>
                                        <span className="text-slate-500">{count} items</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary-500 rounded-full transition-all duration-500"
                                            style={{ width: `${(count / totalItems) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
