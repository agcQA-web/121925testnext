'use client';

import { useState } from 'react';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsImageHovered(true)}
      onMouseLeave={() => setIsImageHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl transition-all duration-200 group-hover:shadow-2xl">
        {/* Image Carousel */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />

          {/* Wishlist Button */}
          <Button
            size="icon"
            variant="ghost"
            className={cn(
              'absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition-all duration-200 shadow-md',
              isWishlisted && 'bg-white'
            )}
            onClick={handleWishlistToggle}
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-all duration-200',
                isWishlisted ? 'fill-primary text-primary' : 'text-foreground'
              )}
            />
          </Button>

          {/* Superhost Badge */}
          {property.host.isSuperhost && (
            <Badge className="absolute top-3 left-3 bg-white text-foreground font-semibold shadow-md">
              Superhost
            </Badge>
          )}

          {/* Navigation Arrows */}
          {property.images.length > 1 && isImageHovered && (
            <>
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition-all duration-200 shadow-md opacity-0 group-hover:opacity-100"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition-all duration-200 shadow-md opacity-0 group-hover:opacity-100"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Image Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {property.images.map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-all duration-200',
                    index === currentImageIndex
                      ? 'bg-white w-4'
                      : 'bg-white/50'
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Property Details */}
      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base leading-tight line-clamp-1 group-hover:underline">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="h-4 w-4 fill-foreground text-foreground" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-muted-foreground">({property.reviewCount})</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-1">
          {property.location}
        </p>

        <p className="text-sm text-muted-foreground">
          {property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
        </p>

        <div className="pt-1">
          <p className="text-base">
            <span className="font-bold">${property.price}</span>
            <span className="text-muted-foreground text-sm"> / night</span>
          </p>
        </div>
      </div>
    </div>
  );
}
