import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Upload, 
  List, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff, 
  X, 
  FileText, 
  Brain, 
  User, 
  MessageSquare,
  Settings,
  Home,
  Search,
  Filter,
  MoreVertical,
  Clock,
  Database
} from 'lucide-react';
import { convertFileToBase64 } from '../utils';
import { Dialog, DialogPanel, Tab } from '@headlessui/react';


// Sensay API Integration
class SensayAdminAPI {
  constructor(apiKey, organizationSecret) {
    this.apiKey = apiKey;
    this.organizationSecret = organizationSecret;
    this.baseUrl = 'https://api.sensay.io/v1';
  }

  async createReplica(replicaData) {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/replicas`, {
          method: 'POST', // HTTP method
          headers: {
            'Content-Type': 'application/json',
            'X-ORGANIZATION-SECRET':this.apiKey,
            'X-API-Version':"2025-03-25"
          },
          body: JSON.stringify(
            {
                "name":replicaData?.name,
                "purpose":replicaData?.purpose,
                "shortDescription":replicaData?.shortDescription,
                "greeting":replicaData?.greeting,
                "type":"character",
                "ownerID":replicaData?.ownerId,
                "private":false,
                "slug":replicaData?.slug,
                "suggestedQuestions":["I need a listing with two bed"],
                "llm":{
                    "model":replicaData?.model,
                    "systemMessage":"Concise, knowledgeable, empathetic and cheerful.",
                    "tools":["getTokenInfo"]
                },
                "voicePreviewText":"Hi, I'm your Sensay replica! How can I assist you today?",
                "isEveryConversationAccessibleBySupport":false
                }
          )
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }
    
        // Return the data in a consistent format
        this.getReplicas();
      } catch (error) {
        // Handle errors
        console.error('Error fetching replicas:', error);
        return {
          success: false,
          error: error.message,
        };
      }
  }

  async getReplicas() {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/replicas`, {
          method: 'GET', // HTTP method
          headers: {
            'Content-Type': 'application/json',
            'X-ORGANIZATION-SECRET':this.apiKey
          },
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }
    
    
        // Return the data in a consistent format
        return {
          success: true,
          items: data.items,
          total: data.total
        };
      } catch (error) {
        // Handle errors
        console.error('Error fetching replicas:', error);
        return {
          success: false,
          error: error.message,
        };
      }
  }

  async getUsageData() {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/users/me/usage`, {
          method: 'GET', // HTTP method
          headers: {
            'Content-Type': 'application/json',
            'X-ORGANIZATION-SECRET':this.apiKey,
            'X-USER-ID':"undefined_joe",
            'X-API-Version':"2025-03-25"
          },
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }
    
        // Return the data in a consistent format
        return {
          success: true,
          conversations: data.conversations,
          knowledgeBaseEntries: data.knowledgeBaseEntries
        };
      } catch (error) {
        // Handle errors
        console.error('Error fetching replicas:', error);
        return {
          success: false,
          error: error.message,
        };
      }
  }

  async getKnowledgeBases(replicaUuid) {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/replicas/${replicaUuid}/knowledge-base`, {
          method: 'GET', // HTTP method
          headers: {
            'Content-Type': 'application/json',
            'X-ORGANIZATION-SECRET':this.apiKey
          },
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }
    
    
        await new Promise(resolve => setTimeout(resolve, 1200));
        // Return the data in a consistent format
        return {
          success: true,
          items: data.items,
          total: data.total
        };
      } catch (error) {
        // Handle errors
        console.error('Error fetching replica KDB:', error);
        return {
          success: false,
          error: error.message,
        };
      }
  }

  async uploadKnowledgeBase(replicaUuid, link) {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/replicas/${replicaUuid}/knowledge-base`, {
          method: 'POST', // HTTP method
          headers: {
            'Content-Type': 'application/json',
            'X-ORGANIZATION-SECRET':this.apiKey,
            'X-API-Version':"2025-03-25"
          },
          body: JSON.stringify(
            {
                "title":"Listings in Newyork with their details",
                "autoRefresh":true,
                "url":link
            }
          )
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }

            const response2 = await fetch(`${this.baseUrl}/replicas/${replicaUuid}/knowledge-base/${data?.results[0]?.knowledgeBaseID}`, {
                method: 'PATCH', // HTTP method
                headers: {
                  'Content-Type': 'application/json',
                  'X-ORGANIZATION-SECRET':this.apiKey,
                  'X-API-Version':"2025-03-25"
                },
                body: JSON.stringify(
                  {
                    "title": "Listings Detail",
                    "generatedTitle": "Property Listing Data for Multiple Luxury Properties",
                    "summary": "This document provides detailed information for three distinct luxury property listings: a Luxurious Upper East Side Penthouse, a Brooklyn Heights Historic Townhouse, and a Tribeca Luxury High-Rise Condo. Each listing includes comprehensive data on its overview, location, property details, interior and exterior features, building and unit amenities, utilities, environmental and neighborhood context, media links, agent information, and financing details. The document aims to offer a complete picture of each property for potential buyers, covering everything from architectural style and finishes to local attractions and estimated monthly payments.",
                    "language": "en",
                      "website": {
                        "url": link,
                        "links": [link],
                        "title": "Listings Detail",
                        "description": "This document provides detailed information for three distinct luxury property listings: a Luxurious Upper East Side Penthouse, a Brooklyn Heights Historic Townhouse, and a Tribeca Luxury High-Rise Condo. Each listing includes comprehensive data on its overview, location, property details, interior and exterior features, building and unit amenities, utilities, environmental and neighborhood context, media links, agent information, and financing details. The document aims to offer a complete picture of each property for potential buyers, covering everything from architectural style and finishes to local attractions and estimated monthly payments.",
                        "autoRefresh": false,
                        "screenshotURL": link,
                        "screenshot": btoa(link)
                    }
                  }
                )
              });
        
            // Return the data in a consistent format
            this.getReplicas();

      } catch (error) {
        // Handle errors
        console.error('Error fetching replicas:', error);
        return {
          success: false,
          error: error.message,
        };
      }
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { success: true, knowledgeBaseID: Date.now() };
  }

  async deleteKnowledgeBase(replicaUuid, kbId) {
    try {
        // Replace with your actual API endpoint
        const response = await fetch(`${this.baseUrl}/replicas/${replicaUuid}/knowledge-base/${kbId}`, {
          method: 'DELETE', // HTTP method
          headers: {
            'X-ORGANIZATION-SECRET':this.apiKey,
            "X-API-Version": "2025-03-25"
          },
        });

        // Parse the JSON response
        const data = await response.json();
    
        // Check if the response is successful
        if (!data.success) {
          throw new Error(`HTTP error! Status: ${response.success}`);
        }
        await new Promise(resolve => setTimeout(resolve, 800));
        return { success: true };
      } catch (error) {
        // Handle errors
        console.error('Error fetching replica KDB:', error);
        return {
          success: false,
          error: error.message,
        };
      }
  }
}

// Components
const CreateReplicaModal = ({ isOpen, onClose, onCreateReplica }) => {
  const [formData, setFormData] = useState({
    name: '',
    purpose: '',
    shortDescription: '',
    slug: '',
    greeting: '',
    ownerId: '',
    model: 'gpt-4o',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onCreateReplica(formData);
      setFormData({
        name: '',
        purpose: '',
        shortDescription: '',
        greeting: '',
        ownerId: '',
        slug: '',
        model: 'gpt-4o',
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create New Replica</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., RealtyBot AI Assistant"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                  <input
                    type="text"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Real Estate Assistant"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="The slug of the replica"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Short Description</label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Brief description of the replica's capabilities"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Greeting Message</label>
                <textarea
                  value={formData.greeting}
                  onChange={(e) => setFormData({ ...formData, greeting: e.target.value })}
                  rows={3}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Hello! How can I help you today?"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Owner ID *</label>
                  <input
                    type="text"
                    required
                    value={formData.ownerId}
                    onChange={(e) => setFormData({ ...formData, ownerId: e.target.value })}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="owner-123"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
                  <select
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="gpt-4o">GPT-4 Omni</option>
                    <option value="gpt-5">GPT-5</option>
                    <option value="gemini-2.5-pro">Gemini-2.5 Pro</option>
                    <option value="claude-3-5-haiku-latest">Claude-3.5 Haiku</option>
                    <option value="claude-3-7-sonnet-latest">Claude-3.7 Sonnet</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  </select>
                </div>
              </div>

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">System Message</label>
                <textarea
                  value={formData.systemMessage}
                  onChange={(e) => setFormData({ ...formData, systemMessage: e.target.value })}
                  rows={4}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="You are a helpful real estate assistant specializing in..."
                />
              </div> */}

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Create Replica</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddKnowledgeBaseModal = ({ isOpen, onClose, replica, onUploadKB }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [contentFileLink, setContentFileLink] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file) => {
    if (file && file.size <= 50 * 1024 * 1024) { // 50MB limit
      setSelectedFile(file);
    } else {
      alert('File size must be less than 50MB');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!contentFileLink || !replica) return;
    setIsUploading(true);
    try {
      await onUploadKB(replica.uuid, contentFileLink);
      setSelectedFile(null);
      setContentFileLink(null);
      onClose();
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen || !replica) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Add Knowledge Base</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">
              Add link for knowledge for: <strong>{replica.name}</strong>
            </p>
            <p className="text-xs text-gray-500">
              Supported links: Youtube, Notion, Medium
            </p>
          </div>

          {/* <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? 'border-blue-500 bg-blue-50'
                : selectedFile
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {selectedFile ? (
              <div className="space-y-2">
                <FileText className="w-12 h-12 text-green-600 mx-auto" />
                <p className="text-sm font-medium text-green-800">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                <p className="text-gray-600">Drop your file here or</p>
                <label className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
                  <span>Browse files</span>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.txt,.doc,.docx,.xls,.xlsx"
                    onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
                  />
                </label>
              </div>
            )}
          </div> */}

          <div>
            <input
              type="text"
              placeholder="Knowledge Base Link"
              value={contentFileLink}
              onChange={(e) => setContentFileLink(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
            />
          </div>

          <div className="flex space-x-3 pt-6">
            <button
              onClick={onClose}
              className="flex-1 py-3 cursor-pointer border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={isUploading}
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={!contentFileLink || isUploading}
              className="flex-1 py-3 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
            >
              {isUploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Process</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const KnowledgeBaseListModal = ({ isOpen, onClose, replica, onDeleteKB }) => {
  const [knowledgeBases, setKnowledgeBases] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const sensayAPI = new SensayAdminAPI(import.meta.env.VITE_SENSY_API_KEY, import.meta.env.VITE_SENSY_ORGANIZATION_ID);

  useEffect(() => {
    if (isOpen && replica) {
      loadKnowledgeBases();
    }
  }, [isOpen, replica]);

  const loadKnowledgeBases = async () => {
    setIsLoading(true);
    try {
      const response = await sensayAPI.getKnowledgeBases(replica.uuid);
      setKnowledgeBases(response.items);
    } catch (error) {
      console.error('Error loading knowledge bases:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (kbId) => {
    setDeletingId(kbId);
    try {
      await onDeleteKB(replica.uuid, kbId);
      setKnowledgeBases(prev => prev.filter(kb => kb.id !== kbId));
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'NEW': return 'text-blue-600 bg-blue-100';
      case 'FILE_UPLOADED': return 'text-purple-600 bg-purple-100';
      case 'READY': return 'text-green-600 bg-green-100';
      case 'PROCESSING': return 'text-yellow-600 bg-yellow-100';
      case 'UNPROCESSABLE': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!isOpen || !replica) return null;

  return (
    <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={onClose}>
          <div className="fixed inset-0 z-10 bg-black opacity-50 w-screen overflow-y-auto">
          <div className="flex min-h-full w-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-xl rounded-xl p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto opacity-">
                <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                    <h3 className="text-xl font-semibold text-gray-900">Knowledge Bases</h3>
                    <p className="text-sm text-gray-600 mt-1">
                        Managing knowledge bases for: <strong>{replica.name}</strong>
                    </p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                    <X className="w-6 h-6" />
                    </button>
                </div>

                {isLoading ? (
                    <div className="space-y-4">
                    {[...Array(3)].map((_, index) => (
                        <div key={index} className="animate-pulse">
                        <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                            <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                            <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                            </div>
                            <div className="w-16 h-6 bg-gray-200 rounded"></div>
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                        </div>
                        </div>
                    ))}
                    </div>
                ) : knowledgeBases.length === 0 ? (
                    <div className="text-center py-12">
                    <Database className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No knowledge bases found</p>
                    <p className="text-sm text-gray-400 mt-2">
                        Upload your first knowledge base file to get started
                    </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                    {knowledgeBases.map((kb) => (
                        <div key={kb.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                            <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">
                            {kb.title || kb.filename || 'Untitled'}
                            </h4>
                            <p className="text-sm text-gray-500 truncate">
                            {kb.summary || 'No description'}
                            </p>
                            <div className="flex items-center space-x-4 mt-1 text-xs text-gray-400">
                            <span>ID: {kb.id}</span>
                            <span>Type: {kb.type}</span>
                            <span>Created: {new Date(kb.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                        
                        <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(kb.status)}`}>
                            {kb.status}
                        </div>
                        
                        <button
                            onClick={() => handleDelete(kb.id)}
                            disabled={deletingId === kb.id}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        >
                            {deletingId === kb.id ? (
                            <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                            <Trash2 className="w-4 h-4" />
                            )}
                        </button>
                        </div>
                    ))}
                    </div>
                )}
                </div>
            </div>
      </DialogPanel>
          </div>
          </div>
        </Dialog>
  );
};

// Main Admin Component
const ReplicaAdminDashboard = () => {
  const [replicas, setReplicas] = useState([]);
  const [usageData, setUsageData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isKBModalOpen, setIsKBModalOpen] = useState(false);
  const [isKBListModalOpen, setIsKBListModalOpen] = useState(false);
  const [selectedReplica, setSelectedReplica] = useState(null);

  const sensayAPI = new SensayAdminAPI(import.meta.env.VITE_SENSY_API_KEY, import.meta.env.VITE_SENSY_ORGANIZATION_ID);

  const loadReplicas = async () => {
    setIsLoading(true);
    try {
      const response = await sensayAPI.getReplicas();
      setReplicas(response.items);
    } catch (error) {
      console.error('Error loading replicas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadUsageData = async () => {
    setIsLoading(true);
    try {
      const response = await sensayAPI.getUsageData();
      setUsageData(response);
    } catch (error) {
      console.error('Error loading usage data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReplicas();
    loadUsageData();
  }, []);

  const handleCreateReplica = async (formData) => {
    const response = await sensayAPI.createReplica(formData);
    if (response.success) {
      await loadReplicas(); // Refresh the list
    }
  };

  const handleUploadKB = async (replicaUuid, link) => {
    const response = await sensayAPI.uploadKnowledgeBase(replicaUuid, link);
    return response;
  };

  const handleDeleteKB = async (replicaUuid, kbId) => {
    const response = await sensayAPI.deleteKnowledgeBase(replicaUuid, kbId);
    return response;
  };

  const filteredReplicas = replicas.filter(replica => {
    const matchesSearch = replica.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         replica.short_description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || replica.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'training': return 'text-yellow-600 bg-yellow-100';
      case 'inactive': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">RealtyBot Admin</h1>
              <p className="text-sm text-gray-500">Manage your AI replicas and knowledge bases</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Replica</span>
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search replicas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 text-black py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 text-black py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Visibility</option>
              <option value="false">Public</option>
              <option value="true">Private</option>
            </select>
          </div>
          
          <div className="text-sm text-gray-500">
            {filteredReplicas.length} of {replicas.length} replicas
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {isLoading ? (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="animate-pulse">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
              {[...Array(5)].map((_, index) => (
                <div key={index} className="px-6 py-4 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-gray-200 rounded"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                    <div className="w-16 h-6 bg-gray-200 rounded"></div>
                    <div className="flex space-x-2">
                      <div className="w-8 h-8 bg-gray-200 rounded"></div>
                      <div className="w-8 h-8 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : filteredReplicas.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-2">No replicas found</p>
            <p className="text-gray-400 mb-6">
              {searchTerm ? 'Try adjusting your search criteria' : 'Create your first replica to get started'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Create Your First Replica</span>
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
                <div className="col-span-3">Replica</div>
                <div className="col-span-2">Owner</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Usage</div>
                <div className="col-span-2">Created</div>
                <div className="col-span-1">Actions</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200">
              {filteredReplicas.map((replica) => (
                <div key={replica.uuid} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Replica Info */}
                    <div className="col-span-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Brain className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-gray-900 truncate">{replica.name}</h3>
                            {replica.private ? (
                              <EyeOff className="w-3 h-3 text-gray-400" />
                            ) : (
                              <Eye className="w-3 h-3 text-green-500" />
                            )}
                          </div>
                          <p className="text-sm text-gray-500 truncate">{replica.short_description}</p>
                          <p className="text-xs text-gray-400 truncate" title={replica.uuid}>
                            {replica.uuid.split('-')[0]}...
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Owner */}
                    <div className="col-span-2">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 truncate">
                          {replica.ownerID}
                        </span>
                      </div>
                    </div>

                    {/* Status */}
                    <div className="col-span-2">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(replica.status)}`}>
                          {replica.llm.model}
                        </span>
                      </div>
                    </div>

                    {/* Usage Stats */}
                    <div className="col-span-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1 text-sm">
                          <MessageSquare className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{replica.chat_history_count} chats</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm">
                          <Database className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{replica.kb_count} KBs</span>
                        </div>
                      </div>
                    </div>

                    {/* Created Date */}
                    <div className="col-span-2">
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span>{new Date(replica.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="col-span-1">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => {
                            setSelectedReplica(replica);
                            setIsKBModalOpen(true);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Add Knowledge Base"
                        >
                          <Upload className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => {
                            setSelectedReplica(replica);
                            setIsKBListModalOpen(true);
                          }}
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                          title="List Knowledge Bases"
                        >
                          <List className="w-4 h-4" />
                        </button>
                        
                        <div className="relative group">
                          <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                            <div className="py-1 min-w-[120px]">
                              <button className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                                <Edit3 className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                                <Settings className="w-3 h-3" />
                                <span>Settings</span>
                              </button>
                              <button className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2">
                                <Trash2 className="w-3 h-3" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        {replicas.length > 0 && (
          <div className="grid grid-cols-4 gap-6 mt-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Replicas</p>
                  <p className="text-2xl font-semibold text-gray-900">{replicas.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Public Replicas</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {replicas.filter(r => r.private === false).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Chats</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {usageData?.conversations?.currentMonthTotal}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Knowledge Bases</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {usageData?.knowledgeBaseEntries?.total}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateReplicaModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateReplica={handleCreateReplica}
      />

      <AddKnowledgeBaseModal
        isOpen={isKBModalOpen}
        onClose={() => {
          setIsKBModalOpen(false);
          setSelectedReplica(null);
        }}
        replica={selectedReplica}
        onUploadKB={handleUploadKB}
      />

      <KnowledgeBaseListModal
        isOpen={isKBListModalOpen}
        onClose={() => {
          setIsKBListModalOpen(false);
          setSelectedReplica(null);
        }}
        replica={selectedReplica}
        onDeleteKB={handleDeleteKB}
      />
    </div>
  );
};

export default ReplicaAdminDashboard;