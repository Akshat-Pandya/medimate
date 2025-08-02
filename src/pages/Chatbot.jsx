// import React from "react";

// const Chatbot = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">Chatbot</h1>
//     </div>
//   );
// };

// export default Chatbot;

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  Bot, 
  User, 
  Clock,
  Heart,
  Pill,
  Thermometer,
  Brain,
  Activity
} from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m MediBot, your personal health assistant. How can I help you today?',
      timestamp: new Date(Date.now() - 5000)
    },
    {
      id: 2,
      type: 'bot',
      content: 'I can help you with symptoms, suggest remedies, provide health tips, or answer medical questions. What\'s on your mind?',
      timestamp: new Date(Date.now() - 3000)
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const quickSuggestions = [
    {
      text: "I have a headache",
      icon: Brain,
      color: "bg-purple-100 text-purple-700 border-purple-200"
    },
    {
      text: "Suggest a diet plan",
      icon: Heart,
      color: "bg-green-100 text-green-700 border-green-200"
    },
    {
      text: "What should I do for fever?",
      icon: Thermometer,
      color: "bg-red-100 text-red-700 border-red-200"
    },
    {
      text: "Check my medications",
      icon: Pill,
      color: "bg-blue-100 text-blue-700 border-blue-200"
    }
  ];

  // Sample bot responses for demonstration
  const botResponses = {
    'headache': 'For headaches, try these steps:\n\n1. Rest in a quiet, dark room\n2. Apply a cold or warm compress\n3. Stay hydrated\n4. Consider over-the-counter pain relievers\n\nIf headaches persist or worsen, please consult a doctor.',
    'diet': 'Based on your profile (vegetarian), here\'s a balanced diet plan:\n\n🌅 Breakfast: Oats with fruits and nuts\n🌞 Lunch: Dal, rice, vegetables, and salad\n🌙 Dinner: Quinoa bowl with mixed vegetables\n\nRemember to drink 8-10 glasses of water daily!',
    'fever': 'For fever management:\n\n1. Rest and stay hydrated\n2. Take paracetamol as per dosage\n3. Use cool compresses\n4. Wear light clothing\n\nSeek immediate medical attention if fever exceeds 103°F or persists beyond 3 days.',
    'medications': 'Based on your profile, your current medications are:\n\n💊 Amlodipine 5mg - once daily\n💊 Vitamin D3 1000 IU - weekly\n\nRemember to take them as prescribed. Would you like me to set up medication reminders?'
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('headache') || message.includes('head')) {
      return botResponses.headache;
    } else if (message.includes('diet') || message.includes('food') || message.includes('nutrition')) {
      return botResponses.diet;
    } else if (message.includes('fever') || message.includes('temperature')) {
      return botResponses.fever;
    } else if (message.includes('medication') || message.includes('medicine') || message.includes('pill')) {
      return botResponses.medications;
    } else {
      return 'I understand your concern. For personalized medical advice, I recommend consulting with a healthcare professional. In the meantime, is there any specific symptom or health topic you\'d like to know more about?';
    }
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
    inputRef.current?.focus();
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        alert('Voice recognition error. Please try again.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Voice recognition not supported in your browser.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MediBot</h1>
              <p className="text-sm text-gray-600">Your AI Health Assistant</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 h-[calc(100vh-120px)] flex flex-col">
        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-xl flex-1 flex flex-col overflow-hidden">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                {/* Avatar */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  message.type === 'bot' 
                    ? 'bg-teal-500' 
                    : 'bg-blue-500'
                }`}>
                  {message.type === 'bot' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message Content */}
                <div className={`max-w-[70%] ${message.type === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-4 rounded-2xl ${
                    message.type === 'bot' 
                      ? 'bg-gray-100 text-gray-900' 
                      : 'bg-teal-500 text-white'
                  } ${message.type === 'user' ? 'rounded-br-md' : 'rounded-bl-md'}`}>
                    <p className="whitespace-pre-line leading-relaxed">{message.content}</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-1 text-xs text-gray-500 ${
                    message.type === 'user' ? 'justify-end' : 'justify-start'
                  }`}>
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(message.timestamp)}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-6 py-4 border-t border-gray-100">
            <p className="text-sm text-gray-600 mb-3">Quick suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion, index) => {
                const Icon = suggestion.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion.text)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full border text-sm transition-all hover:shadow-md ${suggestion.color}`}
                  >
                    <Icon className="w-4 h-4" />
                    {suggestion.text}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your health question here..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                  rows="1"
                  style={{ maxHeight: '120px' }}
                />
                <button
                  onClick={handleVoiceInput}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-all ${
                    isListening 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
                  title="Voice input"
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              
              <button
                onClick={handleSendMessage}
                disabled={inputMessage.trim() === ''}
                className="p-3 bg-teal-500 text-white rounded-xl hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            
            {isListening && (
              <div className="mt-3 flex items-center justify-center gap-2 text-red-600">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Listening...</span>
              </div>
            )}
          </div>
        </div>

        {/* Health Tips Sidebar (Mobile: Bottom, Desktop: Right) */}
        <div className="mt-4 lg:hidden">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-500" />
              Quick Health Tips
            </h3>
            <div className="text-xs text-gray-600 space-y-1">
              <p>💧 Drink 8 glasses of water daily</p>
              <p>🏃‍♀️ Exercise for 30 minutes regularly</p>
              <p>😴 Get 7-8 hours of sleep</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
<div className="hidden lg:block fixed right-6 top-32 w-72">
  <div className="bg-white rounded-xl shadow-lg p-6">
    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
      <Activity className="w-5 h-5 text-teal-500" />
      Health Tips
    </h3>

    <div className="space-y-4">
      {/* Quick Health Tips */}
      <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Daily Health Tips</h4>
        <div className="space-y-2 text-xs text-gray-600">
          <div className="flex items-start gap-2">
            <span className="text-green-500">✓</span>
            <span>Take your medications on time</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-500">💧</span>
            <span>Stay hydrated throughout the day</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-purple-500">🧘‍♀️</span>
            <span>Practice deep breathing for anxiety</span>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-red-800 mb-2">Emergency</h4>
        <button
          onClick={() => window.open('tel:108', '_self')}
          className="w-full bg-red-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
        >
          Call 108
        </button>
      </div>
    </div>
  </div>
</div>
</div>
  );
};

export default Chatbot;



// 🔌 APIs Used
// ➤ POST /api/chatbot
// Input: { "message": "user input" }

// Output: { "reply": "bot's response" }

// Backend could be OpenAI, Google Dialogflow, or custom logic.

// ➤ (Optional) GET /api/chat-history
// To load previous chats if stored.

// ➤ (Optional) POST /api/log-chat
// To save chat logs per user (if needed for review or learning).