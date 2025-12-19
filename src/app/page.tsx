'use client';

import { useState, useEffect } from 'react';
import NavigationBar from '@/components/navigation-bar';
import FilterPills from '@/components/filter-pills';
import PropertyGrid from '@/components/property-grid';
import MapToggle from '@/components/map-toggle';
import { mockProperties } from '@/data/mockData';
import { Property } from '@/types/property';

export default function Page() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [isMapView, setIsMapView] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Simulate filtering with loading state
    setIsLoading(true);
    const timer = setTimeout(() => {
      if (activeCategory === 'all') {
        setFilteredProperties(mockProperties);
      } else {
        const filtered = mockProperties.filter(
          (property) => property.category.toLowerCase() === activeCategory.toLowerCase()
        );
        setFilteredProperties(filtered);
      }
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <NavigationBar />
      <FilterPills 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory}
      />
      
      <main className="container mx-auto px-6 py-8">
        {isMapView ? (
          <div className="h-[calc(100vh-200px)] bg-muted rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-xl font-semibold mb-2">Map View</h3>
              <p className="text-muted-foreground">Interactive map would be displayed here</p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-sm text-muted-foreground">
                {filteredProperties.length} {filteredProperties.length === 1 ? 'stay' : 'stays'} 
                {activeCategory !== 'all' && (
                  <span> in {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}</span>
                )}
              </h2>
            </div>
            <PropertyGrid properties={filteredProperties} isLoading={isLoading} />
          </>
        )}
      </main>

      <MapToggle isMapView={isMapView} onToggle={() => setIsMapView(!isMapView)} />
    </div>
  );
}
