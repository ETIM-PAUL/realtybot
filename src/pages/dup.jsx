import React, { useState, useEffect, useRef } from 'react';
import { Send, Home, Calendar, Globe, MapPin, Bed, Bath, Square, DollarSign, Video, Phone, Mail, Clock, Star, Filter, X, User } from 'lucide-react';
import { translations } from '../utils';
import AccountModal from '../components/AccountModal';
import PropertyCard from '../components/PropertyCard';
import LanguageSelector from '../components/LanguageSelector';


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
      this.baseUrl = 'https://api.sensay.io/v1';
    }
  
    async chatWithBot(message, userId, replicaUuid) {
      try {
          // Replace with your actual API endpoint
          const response = await fetch(`${this.baseUrl}/replicas/28e10575-5705-4146-a431-1dcad09f1c56/chat/completions`, {
            method: 'POST', // HTTP method
            headers: {
              'Content-Type': 'application/json',
              'X-ORGANIZATION-SECRET':this.apiKey,
              'X-USER-ID':"undefined_joe",
              'X-API-Version':"2025-03-25"
            },
            body: JSON.stringify(
            {
                "content":message,
                "skip_chat_history":false,
                "source":"web"
            }
              )
          });

          // Parse the JSON response
          const data = await response.json();

          console.log(data)
      
          // Check if the response is successful
          if (!data.success) {
            throw new Error(`HTTP error! Status: ${response.success}`);
          }
      
      
          await new Promise(resolve => setTimeout(resolve, 1200));
          // Return the data in a consistent format
          return data.content;
        } catch (error) {
          // Handle errors
          console.error('Error fetching replica KDB:', error);
          return {
            success: false,
            error: error.message,
          };
        }
    }
  
    // generateBotResponse(message) {
    //   const lowerMessage = message.toLowerCase();
      
    //   if (lowerMessage.includes('looking for') || lowerMessage.includes('find') || lowerMessage.includes('search')) {
    //     return "I'll help you find the perfect property! Based on your criteria, I've found some great options. Let me show you what's available.";
    //   }
      
    //   if (lowerMessage.includes('tour') || lowerMessage.includes('visit') || lowerMessage.includes('schedule')) {
    //     return "I'd be happy to schedule a tour for you! Would you prefer a virtual tour or an in-person visit? I have several time slots available.";
    //   }
      
    //   if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    //     return "I can help you understand the pricing and financing options. The properties I've shown range from $285k to $750k. Would you like me to explain the market analysis?";
    //   }
      
    //   return "I'm here to help with all your real estate needs! I can assist with property searches, schedule tours, provide market insights, and connect you with our expert agents.";
    // }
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
    const [userDetails, setUserDetails] = useState(localStorage.getItem("user_details") ? JSON.parse(localStorage.getItem("user_details")) : {});
    const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);

    const messagesEndRef = useRef(null);
    const sensayAPI = new SensayAPI(import.meta.env.VITE_SENSY_API_KEY); // Replace with actual API key
    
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
    
    const handleAccountModal = () => {
      setIsAccountModalOpen(true);
    };
    const handleLogout = () => {
      localStorage.removeItem("user_details")
      setUserDetails({});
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
            {!userDetails?.id &&  
            <button
                onClick={handleAccountModal}
                className="px-6 py-3 bg-blue-600 cursor-pointer text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Sign Up</span>
            </button>
            }
            {userDetails?.id &&  
            <button
                onClick={handleLogout}
                className="px-6 py-3 bg-red-600 cursor-pointer text-white rounded-xl hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Logout</span>
            </button>
            }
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
        
          {isAccountModalOpen &&
            <AccountModal setUserDetails={setUserDetails} isOpen={isAccountModalOpen} onClose={() => setIsAccountModalOpen(false)} />
          }
        </div>
      );
    };
    
  export default RealtyBotApp;