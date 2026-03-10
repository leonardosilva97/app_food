import { categories } from '@/data/products';
import { useCategoryNavigation } from '@/hooks/useCategorySync';
import { Package, Beef, Sandwich, Croissant, CupSoda, IceCream } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Package,
  Beef,
  Sandwich,
  Croissant,
  CupSoda,
  IceCream,
};

export function CategoryNav() {
  const { scrollRef, selectedCategory, handleCategoryClick } = useCategoryNavigation();

  return (
    <div className="sticky top-[88px] z-40 bg-white border-b border-gray-100 shadow-sm">
      <div 
        ref={scrollRef}
        className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((category) => {
          const Icon = iconMap[category.icon];
          const isActive = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              data-category={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap
                font-medium text-sm transition-all duration-200
                active:scale-95 flex-shrink-0
                ${isActive 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
