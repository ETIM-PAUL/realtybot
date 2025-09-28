import React, { useState, useEffect, useRef } from 'react';
import { Send, Home, Calendar, Globe, MapPin, Bed, Bath, Square, DollarSign, Video, Phone, Mail, Clock, Star, Filter, X } from 'lucide-react';
import { translations } from '../utils';
import { PropertyCard } from '../components/PropertyCard';

// Mock Data
const mockProperties = [
    {
      id: '1',
      title: 'Modern Downtown Apartment',
      description: 'Stunning modern apartment with city views and premium amenities.',
      price: 485000,
      currency: '$',
      location: {
        address: '123 Main Street',
        city: 'Downtown',
        state: 'CA',
        country: 'USA'
      },
      details: {
        bedrooms: 3,
        bathrooms: 2,
        sqft: 1200,
        propertyType: 'apartment'
      },
      amenities: ['Parking', 'Gym', 'Rooftop Terrace', 'Concierge'],
      images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400'],
      virtualTourUrl: 'https://example.com/tour1',
      agent: {
        name: 'Sarah Johnson',
        email: 'sarah@realty.com',
        phone: '+1-555-0123'
      },
      rating: 4.8
    },
    // ... other properties ...
  ];
  
  // Sensay API Integration Class
  class SensayAPI {
    constructor(apiKey) {
      this.apiKey = apiKey;
      this.baseUrl = 'https://api.sensay.io';
    }
  
    async chatWithBot(message, userId, replicaUuid) {
      // Simulate API call - replace with actual Sensay API integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      return this.generateBotResponse(message);
    }
  
    generateBotResponse(message) {
      const lowerMessage = message.toLowerCase();
      
      if (lowerMessage.includes('looking for') || lowerMessage.includes('find') || lowerMessage.includes('search')) {
        return "I'll help you find the perfect property! Based on your criteria, I've found some great options. Let me show you what's available.";
      }
      
      if (lowerMessage.includes('tour') || lowerMessage.includes('visit') || lowerMessage.includes('schedule')) {
        return "I'd be happy to schedule a tour for you! Would you prefer a virtual tour or an in-person visit? I have several time slots available.";
      }
      
      if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
        return "I can help you understand the pricing and financing options. The properties I've shown range from $285k to $750k. Would you like me to explain the market analysis?";
      }
      
      return "I'm here to help with all your real estate needs! I can assist with property searches, schedule tours, provide market insights, and connect you with our expert agents.";
    }
  }
  
  // Property Search Engine
  class PropertySearchEngine {
    static searchProperties(properties, criteria) {
      return properties.filter(property => {
        if (criteria.maxPrice && property.price > criteria.maxPrice) return false;
        if (criteria.minPrice && property.price < criteria.minPrice) return false;
        if (criteria.bedrooms && property.details.bedrooms < criteria.bedrooms) return false;
        if (criteria.propertyType && property.details.propertyType !== criteria.propertyType) return false;
        if (criteria.location && !property.location.city.toLowerCase().includes(criteria.location.toLowerCase())) return false;
        return true;
      });
    }
  
    static parseCriteria(message) {
      const criteria = {};
      
      // Price extraction
      const priceMatch = message.match(/under\s+\$?(\d+(?:,\d{3})*(?:k|K)?)/i);
      if (priceMatch) {
        let price = parseFloat(priceMatch[1].replace(/,/g, ''));
        if (priceMatch[1].toLowerCase().includes('k')) {
          price *= 1000;
        }
        criteria.maxPrice = price;
      }
      
      // Bedroom extraction
      const bedroomMatch = message.match(/(\d+)[-\s]*bedroom/i);
      if (bedroomMatch) {
        criteria.bedrooms = parseInt(bedroomMatch[1]);
      }
      
      // Property type extraction
      if (message.toLowerCase().includes('apartment')) criteria.propertyType = 'apartment';
      if (message.toLowerCase().includes('house')) criteria.propertyType = 'house';
      if (message.toLowerCase().includes('condo')) criteria.propertyType = 'condo';
      
      return criteria;
    }
  }
  
  // Components
  const LanguageSelector = ({ currentLang, onLanguageChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const languages = [
      { code: 'en', name: 'English', flag: '🇺🇸' },
      { code: 'es', name: 'Español', flag: '🇪🇸' },
      { code: 'fr', name: 'Français', flag: '🇫🇷' }
    ];
  
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span>{languages.find(l => l.code === currentLang)?.flag}</span>
        </button>
        
        {isOpen && (
          <div className="absolute top-full right-0 mt-2 bg-white border rounded-lg shadow-lg z-10 min-w-[120px]">
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setIsOpen(false);
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };
  
  // Main App Component
  const RealtyBotApp = () => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState('en');
    const [properties, setProperties] = useState(mockProperties);
    const [filteredProperties, setFilteredProperties] = useState(mockProperties);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [currentFilters, setCurrentFilters] = useState({});
    
    const messagesEndRef = useRef(null);
    const sensayAPI = new SensayAPI('your-api-key'); // Replace with actual API key
    
    const t = translations[currentLanguage];
  
    useEffect(() => {
      // Add welcome message
      const welcomeMessage = {
        id: '1',
        content: t.welcome,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages([welcomeMessage]);
    }, [currentLanguage]);
  
    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
  
    const handleSendMessage = async () => {
      if (!inputMessage.trim()) return;
  
      const userMessage = {
        id: Date.now().toString(),
        content: inputMessage,
        sender: 'user',
        timestamp: new Date(),
        type: 'text'
      };
  
      setMessages(prev => [...prev, userMessage]);
      setInputMessage('');
      setIsLoading(true);
  
      try {
        // Check if this is a property search
        const criteria = PropertySearchEngine.parseCriteria(inputMessage);
        const hasSearchCriteria = Object.keys(criteria).length > 0;
  
        if (hasSearchCriteria) {
          const searchResults = PropertySearchEngine.searchProperties(properties, criteria);
          
          const botResponse = {
            id: (Date.now() + 1).toString(),
            content: searchResults.length > 0 
              ? `Great! I found ${searchResults.length} properties that match your criteria. Here are the top matches:`
              : "I couldn't find properties matching your exact criteria. Let me show you some similar options:",
            sender: 'bot',
            timestamp: new Date(),
            type: 'property',
            data: searchResults.slice(0, 6)
          };
  
          setMessages(prev => [...prev, botResponse]);
          setFilteredProperties(searchResults);
        } else {
          // Use Sensay API for general conversation
          const botReply = await sensayAPI.chatWithBot(inputMessage, 'user123', 'replica-uuid');
          
          const botMessage = {
            id: (Date.now() + 1).toString(),
            content: botReply,
            sender: 'bot',
            timestamp: new Date(),
            type: 'text'
          };
  
          setMessages(prev => [...prev, botMessage]);
        }
      } catch (error) {
        console.error('Error sending message:', error);
        const errorMessage = {
          id: (Date.now() + 1).toString(),
          content: "I'm sorry, I encountered an issue. Please try again.",
          sender: 'bot',
          timestamp: new Date(),
          type: 'text'
        };
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    };
  
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    };
  
    const handleScheduleTour = (property) => {
      setSelectedProperty(property);
      setIsBookingModalOpen(true);
    };
  
    const handleViewDetails = (property) => {
      const detailMessage = {
        id: Date.now().toString(),
        content: `Here are the detailed information for ${property.title}:`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'property',
        data: [property]
      };
      setMessages(prev => [...prev, detailMessage]);
    };
  
    const handleBookTour = (property, slot) => {
      const confirmationMessage = {
        id: Date.now().toString(),
        content: `${t.bookingSuccess} Your ${slot.type} tour for ${property.title} is scheduled for ${slot.date} at ${slot.time} with ${slot.agent}.`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'booking',
        data: { property, slot }
      };
      setMessages(prev => [...prev, confirmationMessage]);
    };
  
    const handleApplyFilters = (filters) => {
      setCurrentFilters(filters);
      const filtered = PropertySearchEngine.searchProperties(properties, {
        minPrice: filters.minPrice ? parseInt(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : undefined,
        bedrooms: filters.bedrooms ? parseInt(filters.bedrooms) : undefined,
        propertyType: filters.propertyType || undefined,
        location: filters.location || undefined
      });
      setFilteredProperties(filtered);
      
      const filterMessage = {
        id: Date.now().toString(),
        content: `I've filtered the properties based on your criteria and found ${filtered.length} matches:`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'property',
        data: filtered
      };
      setMessages(prev => [...prev, filterMessage]);
    };
  
    const handleLanguageChange = (newLanguage) => {
      setCurrentLanguage(newLanguage);
      const langMessage = {
        id: Date.now().toString(),
        content: translations[newLanguage].welcome,
        sender: 'bot',
        timestamp: new Date(),
        type: 'language'
      };
      setMessages(prev => [...prev, langMessage]);
    };
  
    const MessageComponent = ({ message }) => {
      const isBot = message.sender === 'bot';
      
      return (
        <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
          <div className={`max-w-[80%] ${isBot ? 'bg-gray-100' : 'bg-blue-600 text-white'} rounded-2xl p-4`}>
            {isBot && (
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Home className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600">RealtyBot AI</span>
              </div>
            )}
            
            <p className={`text-sm ${isBot ? "text-black" : "text-white"} leading-relaxed`}>{message.content}</p>
            
            {message.type === 'property' && message.data && (
              <div className="mt-4 grid gap-4">
                {message.data.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    language={currentLanguage}
                    onScheduleTour={handleScheduleTour}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
            
            {message.type === 'booking' && message.data && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Booking Confirmed</span>
                </div>
                <div className="mt-2 text-sm text-green-700">
                  <p><strong>{message.data.property.title}</strong></p>
                  <p>{message.data.slot.date} at {message.data.slot.time}</p>
                  <p>Type: {message.data.slot.type}</p>
                  <p>Agent: {message.data.slot.agent}</p>
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between mt-2">
              <span className={`${isBot ? "text-black" : "text-white"} text-xs text-gray-500`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>
      );
    };
  
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">RealtyBot AI</h1>
                <p className="text-sm text-gray-500">Your multilingual real estate assistant</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">            
              <LanguageSelector
                currentLang={currentLanguage}
                onLanguageChange={handleLanguageChange}
              />
            </div>
          </div>
        </div>
  
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-4xl mx-auto">
            {messages.map(message => (
              <MessageComponent key={message.id} message={message} />
            ))}
            
            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-100 rounded-2xl p-4 max-w-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <Home className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">RealtyBot AI</span>
                  </div>
                  <div className="flex space-x-1 mt-3">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
  
        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={t.searchPlaceholder}
                  className="w-full px-4 text-black py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={1}
                  style={{ maxHeight: '120px', minHeight: '48px' }}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.send}</span>
                </button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={() => setInputMessage("I'm looking for a 3-bedroom apartment under $500k")}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                🏠 3-bedroom apartment
              </button>
                <button
                  onClick={() => setInputMessage("Show me luxury houses with gardens")}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  🌿 Luxury houses
                </button>
                <button
                  onClick={() => setInputMessage("Schedule a virtual tour")}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  📹 Virtual tour
                </button>
                <button
                  onClick={() => setInputMessage("Tell me about the neighborhood")}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  🗺️ Neighborhood info
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    };
    
  export default RealtyBotApp;