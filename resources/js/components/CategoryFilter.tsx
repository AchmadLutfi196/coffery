import { motion } from 'framer-motion';
import { useState } from 'react';

interface FilterCategory {
    id: string;
    name: string;
    count: number;
}

interface CategoryFilterProps {
    categories: FilterCategory[];
    selectedCategory: string;
    onCategoryChange: (categoryId: string) => void;
}

export function CategoryFilter({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) {
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

    const categoryIcons = {
        'Coffee': '☕',
        'Pastry': '🥐',
        'Dessert': '🍰',
        'Beverage': '�',
        'Food': '�️',
        'All Items': '�'
    };

    return (
        <div className="flex flex-wrap justify-center gap-4 py-8">
            {categories.map((category, index) => {
                const isSelected = selectedCategory === category.id;
                const icon = categoryIcons[category.name as keyof typeof categoryIcons] || '🍽️';
                
                return (
                    <motion.button
                        key={category.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onHoverStart={() => setHoveredCategory(category.id)}
                        onHoverEnd={() => setHoveredCategory(null)}
                        onClick={() => onCategoryChange(category.id)}
                        className={`relative px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                            isSelected
                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                                : 'bg-white/80 backdrop-blur-sm text-amber-700 hover:bg-amber-50 shadow-md'
                        }`}
                    >
                        {/* Glow Effect */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ 
                                opacity: isSelected || hoveredCategory === category.id ? 1 : 0,
                                scale: isSelected || hoveredCategory === category.id ? 1 : 0.8
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl blur-xl opacity-30 -z-10"
                        />
                        
                        {/* Content */}
                        <div className="flex items-center space-x-3">
                            <motion.span
                                animate={{ 
                                    rotate: isSelected ? [0, 20, -20, 0] : 0,
                                    scale: hoveredCategory === category.id ? 1.2 : 1
                                }}
                                transition={{ duration: 0.5 }}
                                className="text-2xl"
                            >
                                {icon}
                            </motion.span>
                            
                            <div className="text-left">
                                <div className="font-bold">
                                    {category.name}
                                </div>
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: isSelected ? 'auto' : 0 }}
                                    className="text-sm opacity-90 overflow-hidden"
                                >
                                    {category.count} items
                                </motion.div>
                            </div>
                        </div>

                        {/* Selection Indicator */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: isSelected ? 1 : 0 }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        >
                            ✓
                        </motion.div>
                    </motion.button>
                );
            })}
        </div>
    );
}
