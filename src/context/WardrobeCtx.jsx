import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const WardrobeContext = createContext();

export const useWardrobe = () => {
    const context = useContext(WardrobeContext);
    if (!context) {
        throw new Error('useWardrobe must be used within a WardrobeProvider');
    }
    return context;
};

const STORAGE_KEYS = {
    ITEMS: 'digital_wardrobe_items',
    OUTFITS: 'digital_wardrobe_outfits',
};

export const WardrobeProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [outfits, setOutfits] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load data from localStorage on mount
    useEffect(() => {
        try {
            const storedItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
            const storedOutfits = localStorage.getItem(STORAGE_KEYS.OUTFITS);

            if (storedItems) setItems(JSON.parse(storedItems));
            if (storedOutfits) setOutfits(JSON.parse(storedOutfits));
        } catch (error) {
            console.error('Failed to load wardrobe data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Save data to localStorage whenever it changes
    useEffect(() => {
        if (!loading) {
            localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
        }
    }, [items, loading]);

    useEffect(() => {
        if (!loading) {
            localStorage.setItem(STORAGE_KEYS.OUTFITS, JSON.stringify(outfits));
        }
    }, [outfits, loading]);

    // --- Actions ---

    const addItem = (item) => {
        const newItem = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            ...item,
        };
        setItems((prev) => [newItem, ...prev]);
    };

    const updateItem = (id, updatedFields) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
        );
    };

    const deleteItem = (id) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
        // Also remove this item from any outfits? Or keep it?
        // For now, let's leave outfits intact but maybe warn user or handle visual missing item
    };

    const addOutfit = (outfit) => {
        const newOutfit = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            ...outfit,
        };
        setOutfits((prev) => [newOutfit, ...prev]);
    };

    const deleteOutfit = (id) => {
        setOutfits((prev) => prev.filter((outfit) => outfit.id !== id));
    };

    const value = {
        items,
        outfits,
        loading,
        addItem,
        updateItem,
        deleteItem,
        addOutfit,
        deleteOutfit,
    };

    return (
        <WardrobeContext.Provider value={value}>
            {children}
        </WardrobeContext.Provider>
    );
};
