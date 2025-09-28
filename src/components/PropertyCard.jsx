import { translations } from "../utils";
import { Send, Home, Calendar, Globe, MapPin, Bed, Bath, Square, DollarSign, Video, Phone, Mail, Clock, Star, Filter, X } from 'lucide-react';


const PropertyCard = ({ property, language, onScheduleTour, onViewDetails }) => {
    const t = translations[language];
  
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="relative">
          <img 
            src={property.images[0]} 
            alt={property.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">{property.rating}</span>
          </div>
          {property.virtualTourUrl && (
            <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
              <Video className="w-4 h-4" />
              <span>{t.virtualTour}</span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{property.title}</h3>
          
          <div className="flex items-center space-x-1 text-gray-600 mb-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{property.location.address}, {property.location.city}</span>
          </div>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center space-x-1 text-gray-600">
              <Bed className="w-4 h-4" />
              <span className="text-sm">{property.details.bedrooms} {t.bedrooms}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600">
              <Bath className="w-4 h-4" />
              <span className="text-sm">{property.details.bathrooms} {t.bathrooms}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600">
              <Square className="w-4 h-4" />
              <span className="text-sm">{property.details.sqft} {t.sqft}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">{t.amenities}:</p>
            <div className="flex flex-wrap gap-1">
              {property.amenities.slice(0, 3).map(amenity => (
                <span key={amenity} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">
                {property.currency}{property.price.toLocaleString()}
              </span>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => onViewDetails(property)}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Details
              </button>
              <button
                onClick={() => onScheduleTour(property)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.schedule}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default PropertyCard;
