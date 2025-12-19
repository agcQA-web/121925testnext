export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  host: {
    name: string;
    isSuperhost: boolean;
  };
  availableDates: {
    start: string;
    end: string;
  };
  amenities: string[];
  propertyType: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
}
