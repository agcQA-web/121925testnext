'use client';

import { X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface FilterPillsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterPills({ activeCategory, onCategoryChange }: FilterPillsProps) {
  return (
    <div className="sticky top-[73px] z-40 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
          {/* Category Pills */}
          <div className="flex gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap transition-all duration-200 text-sm font-medium',
                    isActive
                      ? 'bg-foreground text-background shadow-md'
                      : 'bg-background hover:bg-muted border border-border hover:border-foreground/20 hover:shadow-sm'
                  )}
                >
                  <span className="text-lg">{category.icon}</span>
                  <span>{category.name}</span>
                  {isActive && (
                    <X 
                      className="h-4 w-4 ml-1" 
                      onClick={(e) => {
                        e.stopPropagation();
                        onCategoryChange('all');
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Filters Button */}
          <div className="ml-auto pl-4 border-l">
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-full border-border hover:shadow-md transition-shadow whitespace-nowrap"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
