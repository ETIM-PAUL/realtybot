# 🏡 RealtyBot AI - Multilingual Real Estate Assistant

> **RealtyBot AI: Multilingual Real Estate Assistant** - A sophisticated AI-powered real estate chatbot built on Sensay's platform that revolutionizes property discovery through intelligent conversation, multilingual support, and automated lead nurturing.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [How It Uses Sensay AI](#how-it-uses-sensay-ai)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage Guide](#usage-guide)
- [API Integration](#api-integration)
- [Deployment](#deployment)
- [Demo & Screenshots](#demo--screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🌟 Overview

RealtyBot AI is an intelligent real estate assistant that automates the entire property discovery journey—from initial inquiry to appointment booking. Built on [Sensay's advanced AI platform](https://sensay.io/), it provides 24/7 multilingual customer service, reducing agent workload by 80% while delivering personalized experiences across multiple platforms.

### **Why RealtyBot AI?**

Traditional real estate processes are time-consuming and require constant human intervention. RealtyBot AI solves this by:

- 🤖 **Automating repetitive tasks** - Property searches, FAQs, tour scheduling
- 🌍 **Breaking language barriers** - Native support for multiple laguages like English, Spanish, French, etc.
- 📊 **Qualifying leads automatically** - Intelligent conversation analysis
- 🎯 **Personalizing recommendations** - AI-powered property matching
- 📱 **Operating 24/7** - Never miss a potential client

### **Built For:**
- Real estate agencies looking to scale operations
- Independent agents managing multiple clients
- Property management companies
- International real estate markets
- Real estate tech startups

---

## 🚀 Key Features

### **1. Intelligent Conversational AI**
- Natural language understanding for property searches
- Context-aware conversations that remember user preferences
- Smart query parsing (e.g., "3-bedroom apartment under $500k")
- Intent recognition for different user needs

### **2. Multilingual Support**
- **English** - Full support with US real estate terminology
- **Spanish (Español)** - Native Spanish conversations
- **French (Français)** - Complete French language support
- Auto-detection of user language preferences
- Seamless language switching during conversations

### **3. Property Discovery & Search**
- Advanced filtering (price, bedrooms, location, amenities)
- Natural language property search
- Interactive property display with formatted details
- Comparative property analysis

### **4. Virtual Tour Scheduling**
- Automated appointment booking system
- Calendar integration with agent availability
- Virtual and in-person tour options
- Automated confirmation emails and reminders
- Timezone-aware scheduling

### **5. Lead Management & Nurturing**
- Intelligent lead scoring based on engagement
- Automated follow-up sequences
- CRM integration capabilities
- Conversation history tracking
- Property view analytics

### **6. Admin Dashboard**
- Complete replica management interface
- Knowledge base upload and management
- User analytics and metrics
- Multi-replica support
- Real-time monitoring

---

## 🧠 How It Uses Sensay AI

RealtyBot AI is powered entirely by [Sensay's AI platform](https://sensay.io), which provides the foundation for creating intelligent, conversational AI agents (replicas) that can engage users naturally and effectively.

### **What is Sensay?**

Sensay is an advanced AI platform that enables anyone to create custom AI chatbots without engineering expertise. It provides:

- **LLM Integration** - Seamless access to GPT-4, GPT-3.5, and other models
- **Knowledge Base Management** - Train AI with custom data
- **Multi-Platform Deployment** - Web, WhatsApp, Telegram, Discord, Email
- **Conversation Memory** - Context-aware interactions
- **API & SDK** - Full programmatic control

### **Sensay Integration Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                    RealtyBot AI Application                  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐      ┌──────────────┐      ┌────────────┐ │
│  │   React UI   │─────▶│ API Service  │─────▶│  Backend   │ │
│  │  Components  │      │   Layer      │      │   Logic    │ │
│  └──────────────┘      └──────────────┘      └────────────┘ │
│                               │                              │
└───────────────────────────────┼──────────────────────────────┘
                                │
                    ┌───────────▼──────────────┐
                    │    Sensay API Gateway    │
                    │  (api.sensay.io)         │
                    └───────────┬──────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
┌───────▼────────┐    ┌────────▼────────┐    ┌────────▼────────┐
│   Replicas     │    │  Knowledge Base │    │   Chat Engine   │
│  Management    │    │   (Training)    │    │   (OpenAI GPT)  │
└────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        └───────────────────────┴───────────────────────┘
                                │
                    ┌───────────▼──────────────┐
                    │   Sensay AI Platform     │
                    │  (Machine Learning Core) │
                    └──────────────────────────┘
```

### **Core Sensay Components Used**

#### **1. Replicas (AI Agents)**

A **replica** in Sensay is an AI agent with a specific personality, knowledge base, and purpose. RealtyBot uses replicas to create specialized real estate assistants:

```javascript
// Creating a Real Estate Replica
const replicaData = {
  name: "RealtyBot AI Assistant",
  shortDescription: "Your multilingual real estate expert",
  greeting: "Hello! 🏡 I'm your AI real estate assistant...",
  ownerID: "organization_id",
  private: false,
  slug: "realty-bot-ai",
  llm: {
    provider: "openai",
    model: "gpt-4o"  // GPT-4 Omni for best performance
  },
  systemMessage: "You are a helpful real estate assistant specializing in property discovery..."
};

// Create replica via Sensay API
const response = await sensayAPI.createReplica(replicaData);
```

**Why Replicas Matter:**
- Each replica maintains conversation context
- Replicas can be specialized (e.g., luxury properties, rentals, commercial)
- Multiple replicas can serve different markets or languages
- Replicas learn from interactions to improve responses

#### **2. Knowledge Base Training**

Sensay's knowledge base system allows you to train replicas with custom real estate data:

```javascript
// Training with Property Data
const propertyKnowledge = `
Property Listings Database:
- 125 Remsen Street, Brooklyn Heights: $2.75M, 5BR/3.5BA, Historic Brownstone
- 1200 Fifth Avenue, Upper East Side: $1.85M, 3BR/3.5BA, Luxury Penthouse
- 56 Leonard Street, Tribeca: $3.25M, 2BR/2.5BA, Modern Condo

Market Analysis:
- Average price per sqft in Upper East Side: $850
- Brooklyn Heights median home price: $2.5M
- Tribeca luxury condo market trending upward 4.8% annually

Legal Information:
- New York State Property Law requirements
- Co-op vs Condo differences
- Closing cost estimations (2-4% of purchase price)

Neighborhood Data:
- School ratings and districts
- Transportation access
- Local amenities and shopping
- Safety statistics
`;

// Upload knowledge to replica
await sensayAPI.trainReplica(replicaUuid, propertyKnowledge);
```

**Knowledge Base Formats Supported:**
- **Text** - Direct text input for FAQs, property data
- **PDF** - Property brochures, market reports
- **Excel/CSV** - Property listings, pricing data
- **Word Documents** - Detailed property descriptions
- **JSON** - Structured property data

**Training Process:**
1. **Raw Text Stage** - Upload your content
2. **Processed Text Stage** - Sensay optimizes for understanding
3. **Vector Stage** - Content converted to embeddings
4. **Ready** - Replica can now answer questions about the content

#### **3. Chat Completions API**

The heart of RealtyBot is Sensay's chat completions API:

```javascript
// User asks: "I'm looking for a 3-bedroom apartment under $500k"

const chatResponse = await fetch('https://api.sensay.io/v1/replicas/{replicaUuid}/chat/completions', {
  method: 'POST',
  headers: {
    'X-ORGANIZATION-SECRET': orgSecret,
    'X-API-Version': '2025-03-25',
    'X-USER-ID': userId,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    content: "I'm looking for a 3-bedroom apartment under $500k"
  })
});

// Sensay processes:
// 1. Understands intent (property search)
// 2. Extracts criteria (3 bedrooms, max $500k)
// 3. Queries knowledge base
// 4. Generates natural response with recommendations
```

**What Happens Behind the Scenes:**
1. **Natural Language Understanding** - Sensay parses user intent
2. **Knowledge Retrieval** - Searches trained data for relevant properties
3. **Context Management** - Remembers conversation history
4. **Response Generation** - Creates personalized, natural response
5. **Multi-turn Conversation** - Maintains context for follow-ups

#### **4. Conversation History**

Sensay automatically tracks all conversations for context and analytics:

```javascript
// Retrieve conversation history
const history = await sensayAPI.getChatHistory(replicaUuid, userId);

// Example history structure:
[
  {
    id: 668,
    content: "I'm looking for a 3-bedroom apartment",
    role: "user",
    created_at: "2025-09-28T10:30:00Z"
  },
  {
    id: 669,
    content: "Great! I found 4 properties that match...",
    role: "assistant",
    created_at: "2025-09-28T10:30:02Z"
  }
]
```

**Benefits:**
- **Lead Intelligence** - Understand customer journey
- **Personalization** - Reference previous conversations
- **Analytics** - Track popular searches and pain points
- **Handoff** - Provide context when transferring to human agents

### **Advanced Sensay Features Used**

#### **Multi-Platform Deployment**

Sensay enables RealtyBot to work across multiple channels:

- **Web Chat** - Embedded widget on real estate websites
- **WhatsApp Business** - Direct messaging with clients
- **Telegram** - International client support
- **Email** - Automated email responses
- **Discord** - Community engagement


#### **LLM Selection Strategy**

RealtyBot uses different models for different scenarios:

| Use Case | Model | Why |
|----------|-------|-----|
| General Inquiries | GPT-4 Omni | Best understanding, natural responses |
| Quick FAQs | GPT-3.5 Turbo | Fast, cost-effective |
| Complex Analysis | GPT-4 | Deep reasoning, market insights |
| Multilingual | GPT-4 Omni | Superior translation quality |


### **Rate Limits & Best Practices**

**Sensay API Limits:**
- Knowledge Base uploads: 50MB per file
- API requests: Follow header rate limits
- Concurrent users: No hard limit (scales automatically)

**Best Practices:**
1. **Cache Common Responses** - Store FAQ answers locally
2. **Batch Training** - Upload knowledge bases in logical groups
3. **Error Handling** - Always implement retry logic
4. **User ID Management** - Use consistent user identifiers
5. **Version Headers** - Always specify API version

---

## 🏗️ Architecture

### **System Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend Layer                           │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Chat UI   │  │   Admin    │  │  Analytics │            │
│  │ Component  │  │ Dashboard  │  │  Dashboard │            │
│  └────────────┘  └────────────┘  └────────────┘            │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                  Application Layer                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React Router  │  State Management  │  API Services  │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   Service Layer                              │
│  ┌───────────────┐  ┌────────────────┐  ┌──────────────┐   │
│  │  Sensay API   │  │  Property DB   │  │  Booking     │   │
│  │  Integration  │  │  Service       │  │  Service     │   │
│  └───────────────┘  └────────────────┘  └──────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                  External Services                           │
│  ┌───────────┐  ┌──────────┐  ┌─────────┐  ┌───────────┐  │
│  │  Sensay   │  │ Calendar │  │   CRM   │  │   Email   │  │
│  │    AI     │  │   APIs   │  │   APIs  │  │  Service  │  │
│  └───────────┘  └──────────┘  └─────────┘  └───────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### **Technology Stack**

**Frontend:**
- React 18.2+ (Functional Components & Hooks)
- React Router 6+ (Client-side routing)
- Tailwind CSS (Utility-first styling)
- Lucide React (Icon library)

**Backend Integration:**
- Sensay API (AI/ML Backend)
- RESTful API architecture
- JSON data exchange

**Development Tools:**
- Vite (Build tool)
- ESLint (Code quality)
- Prettier (Code formatting)

---

## 📦 Installation

### **Prerequisites**

- Node.js 16+ and npm/yarn
- Sensay API credentials ([Request here](https://docs.google.com/forms/d/11ExevrfKClc7IfQf7kjEpIiLqHtHE_E42Y752KV7mYY/))
- Modern web browser

### **Step 1: Clone Repository**

```bash
git clone https://github.com/yourusername/realtybot-ai.git
cd realtybot-ai
```

### **Step 2: Install Dependencies**

```bash
npm install
# or
yarn install
```

### **Step 3: Environment Configuration**

Create a `.env` file in the root directory:

```env
# Sensay API Configuration
VITE_SENSAY_API_KEY=your_api_key_here
VITE_SENSAY_ORG_SECRET=your_org_secret_here
VITE_SENSAY_API_VERSION=2025-03-25
VITE_SENSAY_BASE_URL=https://api.sensay.io

# Application Configuration
VITE_APP_NAME=RealtyBot AI
VITE_DEFAULT_LANGUAGE=en

# Optional: External Services
VITE_CALENDAR_API_KEY=your_calendar_api_key
VITE_CRM_API_KEY=your_crm_api_key
```

### **Step 4: Initialize Sensay Replica**

Run the setup script to create your first replica:

```bash
npm run setup:sensay
```

Or manually create via API:

```bash
curl -X POST https://api.sensay.io/v1/replicas \
  -H "X-ORGANIZATION-SECRET: your_org_secret" \
  -H "X-API-Version: 2025-03-25" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "RealtyBot AI Assistant",
    "shortDescription": "Your multilingual real estate expert",
    "greeting": "Hello! I can help you find your perfect property.",
    "ownerID": "your_user_id",
    "private": false,
    "slug": "realty-bot-ai",
    "llm": {
      "provider": "openai",
      "model": "gpt-4o"
    }
  }'
```

### **Step 5: Train Knowledge Base**

Upload your property data and real estate knowledge:

```bash
npm run train:knowledge
```

Or use the admin dashboard UI to upload files.

### **Step 6: Start Development Server**

```bash
npm run dev
```

Navigate to `http://localhost:5173` to see RealtyBot in action!

---

## ⚙️ Configuration

### **Replica Configuration**

Edit `.env.example`:

```javascript
VITE_SENSY_API_KEY="YoursensayAPIKEY"
VITE_SENSY_ORGANIZATION_ID="YoursensayOrgID"
VITE_SENSY_ORGANIZATION_ID_VALID="version"
```

### **Property Data Configuration**

add/update property listings in `your deployed properties site/file/etc`.

---

## 📖 Usage Guide

### **For End Users (Property Seekers)**

#### **Starting a Conversation**

1. Open the chat interface
2. Type your property requirements naturally:
   - "I'm looking for a 3-bedroom apartment under $500k"
   - "Show me luxury condos in Tribeca"
   - "Busco apartamento de 2 dormitorios" (Spanish)

#### **Viewing Properties**

- Property response appear with full details

#### **Scheduling Tours**

1. Click "Schedule Tour" on any property
2. Choose tour type (Virtual or In-Person)
3. Select date and time
4. Confirm booking

### **For Real Estate Agents**

#### **Admin Dashboard**

Access at `/admin`:

**Manage Replicas:**
- Create specialized bots for different markets
- View performance metrics
- Monitor active conversations

**Knowledge Base Management:**
- Upload property listings (PDF, Excel, JSON)
- Add market analysis documents
- Update FAQs and legal information

**Analytics:**
- Track user engagement
- Monitor popular searches
- Identify high-intent leads

#### **Lead Management**

1. **View Conversations** - Access full chat history
2. **Lead Scoring** - AI-powered qualification
3. **Export Data** - Download leads for CRM
4. **Follow-up** - Automated email sequences

---

## 🔌 API Integration

### **Sensay API Client**

```javascript
import { SensayAPI } from './services/sensay';

const sensayAPI = new SensayAPI({
  apiKey: process.env.VITE_SENSAY_API_KEY,
  organizationSecret: process.env.VITE_SENSAY_ORG_SECRET
});

// Chat with replica
const response = await sensayAPI.chatWithBot(
  "Show me properties in Brooklyn",
  userId,
  replicaUuid
);


---

## 🚀 Deployment

### **Vercel Deployment** (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### **Netlify Deployment**

```bash
# Build
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### **Environment Variables**

Ensure all environment variables are set in your hosting platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment
- Docker: Use `.env` file or pass via `-e` flag

---


### **Screenshots**

**Chat Interface:**
```
┌─────────────────────────────────────────┐
│  RealtyBot AI    🌐 EN      ☰          │
├─────────────────────────────────────────┤
│                                          │
│  🤖 Hello! I'm your AI real estate     │
│     assistant. How can I help?         │
│                                          │
│              I'm looking for a          │
│              3-bedroom apartment  💬    │
│                                          │
│  🤖 Great! I found 4 properties...     │
│     [Property Card 1]                   │
│     [Property Card 2]                   │
│                                          │
└─────────────────────────────────────────┘
```

**Admin Dashboard:**
```
┌─────────────────────────────────────────┐
│  Admin Dashboard                        │
├─────────────────────────────────────────┤
│  Total Replicas: 3   Active: 2   📊     │
│                                         │
│  Replicas Table:                        │
│  ┌──────────┬────────┬────────────┐     │
│  │ Name     │ Status │ Convos     │     │
│  ├──────────┼────────┼────────────┤     │
│  │ Main Bot │ Active │ 2          │     │
│  └──────────┴────────┴────────────┘     │
└─────────────────────────────────────────┘
```

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit changes** (`git commit -m 'Add AmazingFeature'`)
4. **Push to branch** (`git push origin feature/AmazingFeature`)
5. **Open Pull Request**

### **Development Guidelines**

- Follow React best practices
- Write meaningful commit messages
- Update documentation
- Add tests for new features

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Sensay AI** - For providing the powerful AI platform
- **OpenAI** - For GPT models powering the conversations
- **React Team** - For the amazing frontend framework
- **Tailwind CSS** - For the utility-first CSS framework

---

## 📞 Support & Contact

- **Sensay Docs**: [https://docs.sensay.io](https://docs.sensay.io)
- **Issues**: [GitHub Issues](https://github.com/ETIM-PAUL/realtybot/issues)
- **Email**: setimpaul22@gmail.com

---

## 🗺️ Roadmap

### **Q4 2025**
- [ ] Voice chat support via Sensay
- [ ] Video call integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard

### **Q1 2026**
- [ ] AI-powered property valuation
- [ ] Mortgage calculator integration
- [ ] 3D virtual tours
- [ ] Blockchain property verification

---

## ⭐ Star History

If you find this project useful, please consider giving it a star!

https://github.com/ETIM-PAUL/realtybot

---

**Built with ❤️ using [Sensay AI](https://sensay.io)**