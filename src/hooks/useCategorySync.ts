import { useEffect, useRef } from 'react';
import { categories } from '@/data/products';
import { useNavigation } from '@/hooks/useNavigation';

export function useActiveCategoryTracker() {
  const { selectedCategory, selectCategory } = useNavigation();
  const categoryRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (const category of categories) {
        const element = categoryRefs.current[category.id];

        if (!element) {
          continue;
        }

        const { offsetTop, offsetHeight } = element;
        const isInView = scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight;

        if (isInView) {
          if (selectedCategory !== category.id) {
            selectCategory(category.id);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectCategory, selectedCategory]);

  const registerCategorySection = (categoryId: string) => (element: HTMLElement | null) => {
    categoryRefs.current[categoryId] = element;
  };

  return {
    registerCategorySection,
  };
}

export function useCategoryNavigation() {
  const { selectedCategory, selectCategory } = useNavigation();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedCategory || !scrollRef.current) {
      return;
    }

    const selectedButton = scrollRef.current.querySelector(`[data-category="${selectedCategory}"]`);
    if (selectedButton) {
      selectedButton.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedCategory]);

  const handleCategoryClick = (categoryId: string) => {
    selectCategory(categoryId === selectedCategory ? null : categoryId);

    const element = document.getElementById(`category-${categoryId}`);
    if (!element) {
      return;
    }

    const headerOffset = 120;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  };

  return {
    scrollRef,
    selectedCategory,
    handleCategoryClick,
  };
}
