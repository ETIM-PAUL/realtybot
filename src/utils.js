export const translations = {
    en: {
      welcome: "Hi there! 👋 I'm your multi ligual virtual real estate assistant. I can show you listings, answer questions, give virtual tours, and book viewings—right here. What are you looking for today?",
      searchPlaceholder: "Tell me what you're looking for... (e.g., 3-bedroom apartment under $500k) in your preferred language",
      send: "Send",
      properties: "Properties",
      tours: "Virtual Tours",
      schedule: "Schedule Tour",
      contact: "Contact Agent",
      bedrooms: "bedrooms",
      bathrooms: "bathrooms",
      sqft: "sq ft",
      amenities: "Amenities",
      bookingSuccess: "Tour scheduled successfully! You'll receive a confirmation email.",
      changeLanguage: "Change Language",
      filterProperties: "Filter Properties",
      priceRange: "Price Range",
      propertyType: "Property Type",
      location: "Location",
      apply: "Apply Filters",
      clear: "Clear",
      virtualTour: "Virtual Tour",
      inPersonTour: "In-Person Tour",
      availableSlots: "Available Time Slots"
    },
    es: {
      welcome: "¡Hola! 🏡 Soy RealtyBot, tu asistente inmobiliario IA. Puedo ayudarte a encontrar propiedades, programar tours y responder preguntas. ¿Cómo puedo ayudarte hoy?",
      searchPlaceholder: "Dime qué estás buscando... (ej: apartamento de 3 dormitorios por menos de $500k)",
      send: "Enviar",
      properties: "Propiedades",
      tours: "Tours Virtuales",
      schedule: "Programar Tour",
      contact: "Contactar Agente",
      bedrooms: "dormitorios",
      bathrooms: "baños",
      sqft: "pies²",
      amenities: "Comodidades",
      bookingSuccess: "¡Tour programado con éxito! Recibirás un email de confirmación.",
      changeLanguage: "Cambiar Idioma",
      filterProperties: "Filtrar Propiedades",
      priceRange: "Rango de Precio",
      propertyType: "Tipo de Propiedad",
      location: "Ubicación",
      apply: "Aplicar Filtros",
      clear: "Limpiar",
      virtualTour: "Tour Virtual",
      inPersonTour: "Tour Presencial",
      availableSlots: "Horarios Disponibles"
    },
    fr: {
      welcome: "Bonjour ! 🏡 Je suis RealtyBot, votre assistant immobilier IA. Je peux vous aider à trouver des propriétés, programmer des visites et répondre aux questions. Comment puis-je vous aider aujourd'hui ?",
      searchPlaceholder: "Dites-moi ce que vous cherchez... (ex: appartement 3 chambres moins de 500k$)",
      send: "Envoyer",
      properties: "Propriétés",
      tours: "Visites Virtuelles",
      schedule: "Programmer Visite",
      contact: "Contacter Agent",
      bedrooms: "chambres",
      bathrooms: "salles de bain",
      sqft: "pi²",
      amenities: "Commodités",
      bookingSuccess: "Visite programmée avec succès ! Vous recevrez un email de confirmation.",
      changeLanguage: "Changer Langue",
      filterProperties: "Filtrer Propriétés",
      priceRange: "Gamme de Prix",
      propertyType: "Type de Propriété",
      location: "Emplacement",
      apply: "Appliquer Filtres",
      clear: "Effacer",
      virtualTour: "Visite Virtuelle",
      inPersonTour: "Visite en Personne",
      availableSlots: "Créneaux Disponibles"
    }
  };

export async function convertFileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file); // Read the file as a Data URL (Base64)
      reader.onload = () => resolve(reader.result); // Resolve with the Base64 string
      reader.onerror = error => reject(error); // Reject on error
    });
  }
  export function formatContent(content) {
    return content
      // turn **bold** into <b>
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      // turn * list items into <li>
      .replace(/^\* (.*)$/gm, "<li>$1</li>")
      // add <ul> around consecutive <li>
      .replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>")
      // add <br> for newlines not part of a list
      .replace(/\n(?!<ul>|<\/ul>)/g, "<br>");
  }