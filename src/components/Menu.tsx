import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { categories, products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Package, Beef, Sandwich, Croissant, CupSoda, IceCream } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Package,
  Beef,
  Sandwich,
  Croissant,
  CupSoda,
  IceCream,
};

export function Menu() {
  const { state, selectCategory } = useApp();
  const categoryRefs = useRef<Record<string, HTMLElement>>({});

  // Track scroll position to update active category
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      
      for (const category of categories) {
        const element = categoryRefs.current[category.id];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            if (state.selectedCategory !== category.id) {
              selectCategory(category.id);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [state.selectedCategory, selectCategory]);

  const groupedProducts = categories.map(category => ({
    category,
    items: products.filter(p => p.category === category.id),
  }));

  return (
    <div className="pb-24">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-6">
        <h2 className="text-2xl font-bold mb-2">Bem-vindo à STOP Lanche! 🍔</h2>
        <p className="text-white/90 text-sm">
          Os melhores hambúrgueres e hot dogs da cidade. 
          Faça seu pedido e receba em casa ou retire no balcão.
        </p>
      </div>

      {/* Category Sections */}
      <div className="px-4 py-6 space-y-8">
        {groupedProducts.map(({ category, items }) => {
          const Icon = iconMap[category.icon];
          
          return (
            <section
              key={category.id}
              id={`category-${category.id}`}
              ref={(el) => {
                if (el) categoryRefs.current[category.id] = el;
              }}
              className="scroll-mt-32"
            >
              <div className="flex items-center gap-2 mb-4">
                {Icon && <Icon className="w-5 h-5 text-red-500" />}
                <h2 className="text-lg font-bold text-gray-900">{category.name}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Empty State - No Products */}
      {groupedProducts.every(g => g.items.length === 0) && (
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">🔍</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-gray-500 text-center">
            Tente selecionar outra categoria
          </p>
        </div>
      )}
    </div>
  );
}
