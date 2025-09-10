// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   MessageCircle, X, Send, User, Bot, Minimize2, Maximize2,
//   Paperclip, RefreshCw, Clock, Check, Shield 
// } from 'lucide-react';
// import './Chatbot.css';

// const Chatbot = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [inputMessage, setInputMessage] = useState('');
//   const [sessionId, setSessionId] = useState(null);
//   const [options, setOptions] = useState([]);
//   const [showInput, setShowInput] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorToast, setErrorToast] = useState(null);
//   const [presence, setPresence] = useState('Online');
  
//   const messagesEndRef = useRef(null);
//   const liveRegionRef = useRef(null);

//   // Your existing API_BASE_URL
//   const API_BASE_URL = 'http://localhost:5000';

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages, isLoading, options]);

//   // Load persisted session
//   useEffect(() => {
//     const sid = localStorage.getItem('bankbot_session_id');
//     if (sid) {
//       setSessionId(sid);
//       loadChatHistory(sid);
//     }
//   }, []);

//   // Presence animation
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPresence(prev => prev === 'Online' ? 'Active' : 'Online');
//     }, 6000);
//     return () => clearInterval(interval);
//   }, []);

//   const apiCall = async (url, options = {}) => {
//     try {
//       const response = await fetch(url, {
//         headers: {
//           'Content-Type': 'application/json',
//           ...options.headers
//         },
//         ...options
//       });
//       if (!response.ok) throw new Error(`HTTP ${response.status}`);
//       return await response.json();
//     } catch (error) {
//       console.error('API Error:', error);
//       throw error;
//     }
//   };

//   const loadChatHistory = async (sessionId) => {
//     try {
//       const data = await apiCall(`${API_BASE_URL}/api/chat/history/${sessionId}`);
//       if (data.history) {
//         const formattedMessages = data.history.map(msg => ({
//           text: msg.message,
//           isUser: msg.is_user,
//           timestamp: new Date(msg.timestamp),
//           id: Date.now() + Math.random()
//         }));
//         setMessages(formattedMessages);
//       }
//     } catch (error) {
//       console.error('Error loading chat history:', error);
//       setErrorToast('Could not load previous conversation');
//       setTimeout(() => setErrorToast(null), 3000);
//     }
//   };

//   const sendMessage = async (message, action = null) => {
//     if (!message && !action) return;

//     setIsLoading(true);
    
//     // Add user message
//     if (message && !action) {
//       const userMessage = {
//         text: message,
//         isUser: true,
//         timestamp: new Date(),
//         id: Date.now() + Math.random()
//       };
//       setMessages(prev => [...prev, userMessage]);
//       setInputMessage('');
//     }

//     try {
//       const payload = {
//         session_id: sessionId,
//         message: message,
//         action: action
//       };

//       const data = await apiCall(`${API_BASE_URL}/api/chat`, {
//         method: 'POST',
//         body: JSON.stringify(payload)
//       });
      
//       if (data) {
//         // Set session ID if new session
//         if (data.session_id && !sessionId) {
//           setSessionId(data.session_id);
//           localStorage.setItem('bankbot_session_id', data.session_id);
//         }

//         // Add bot response
//         if (data.bot_response) {
//           const botMessage = {
//             text: data.bot_response,
//             isUser: false,
//             timestamp: new Date(),
//             id: Date.now() + Math.random()
//           };
//           setMessages(prev => [...prev, botMessage]);
          
//           // Announce to screen readers
//           if (liveRegionRef.current) {
//             liveRegionRef.current.textContent = data.bot_response;
//           }
//         }

//         // Update state
//         setOptions(data.options || []);
//         setShowInput(data.show_input !== false);
//       }
//     } catch (error) {
//       console.error('Error sending message:', error);
//       const errorMessage = {
//         text: 'Sorry, I encountered an error. Please try again.',
//         isUser: false,
//         timestamp: new Date(),
//         id: Date.now() + Math.random(),
//         error: true
//       };
//       setMessages(prev => [...prev, errorMessage]);
//       setErrorToast('Network error. Please try again.');
//       setTimeout(() => setErrorToast(null), 3000);
//     }

//     setIsLoading(false);
//   };

//   const startChat = () => {
//     setMessages([]);
//     setOptions([]);
//     setShowInput(true);
//     sendMessage(null, 'start');
//   };

//   const handleOptionClick = (option) => {
//     const userMessage = {
//       text: option.text,
//       isUser: true,
//       timestamp: new Date(),
//       id: Date.now() + Math.random()
//     };
//     setMessages(prev => [...prev, userMessage]);

//     if (option.action) {
//       sendMessage(null, option.action);
//     } else {
//       sendMessage(null, `menu_${option.id}`);
//     }
//   };

//   const handleInputSubmit = (e) => {
//     e.preventDefault();
//     if (inputMessage.trim()) {
//       sendMessage(inputMessage.trim());
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleInputSubmit(e);
//     }
//   };

//   const toggleChatbot = () => {
//     setIsOpen(!isOpen);
//     if (!isOpen && messages.length === 0) {
//       setTimeout(() => startChat(), 300);
//     }
//   };

//   const toggleMinimize = () => {
//     setIsMinimized(!isMinimized);
//   };

//   const resetSession = () => {
//     localStorage.removeItem('bankbot_session_id');
//     setSessionId(null);
//     startChat();
//   };

//   const formatBotMessage = (text) => {
//     if (!text) return null;

//     // Simple formatting without dangerouslySetInnerHTML
//     const parts = text.split(/(\*\*.*?\*\*)/g);
//     return parts.map((part, index) => {
//       if (part.startsWith('**') && part.endsWith('**')) {
//         return <strong key={index}>{part.slice(2, -2)}</strong>;
//       }
//       return part.split('\n').map((line, lineIndex) => (
//         <React.Fragment key={`${index}-${lineIndex}`}>
//           {lineIndex > 0 && <br />}
//           {line}
//         </React.Fragment>
//       ));
//     });
//   };

//   const formatTime = (date) => {
//     try {
//       const d = date instanceof Date ? date : new Date(date);
//       return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     } catch {
//       return '';
//     }
//   };

//   return (
//     <div className="chatbot-container">
//       {/* Screen reader live region */}
//       <div 
//         ref={liveRegionRef}
//         className="sr-only"
//         role="status"
//         aria-live="polite"
//         aria-atomic="true"
//       />

//       {/* Floating Button */}
//       {!isOpen && (
//         <button 
//           className="chatbot-floating-btn" 
//           onClick={toggleChatbot}
//           aria-label="Open Banking Assistant chat"
//         >
//           <MessageCircle size={24} />
//           <span className="tooltip">Need Help? Chat with us!</span>
//         </button>
//       )}

//       {/* Chat Window */}
//       {isOpen && (
//         <div className={`chatbot-window ${isMinimized ? 'minimized' : ''}`}>
//           {/* Header */}
//           <div className="chatbot-header">
//             <div className="header-left">
//               <div className="bot-avatar">
//                 <Bot size={20} />
//               </div>
//               <div className="header-text">
//                 <h4>Banking Assistant</h4>
//                 <span className="status">
//                   <span className={`presence-dot ${presence.toLowerCase()}`}></span>
//                   {presence}
//                 </span>
//               </div>
//             </div>
//             <div className="header-actions">
//               <button 
//                 className="reset-btn"
//                 onClick={resetSession}
//                 title="New session"
//                 aria-label="Start a new session"
//               >
//                 <Shield size={16} />
//               </button>
//               <button 
//                 className="minimize-btn" 
//                 onClick={toggleMinimize}
//                 aria-label={isMinimized ? 'Maximize chat' : 'Minimize chat'}
//               >
//                 {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
//               </button>
//               <button 
//                 className="close-btn" 
//                 onClick={() => setIsOpen(false)}
//                 aria-label="Close chat"
//               >
//                 <X size={16} />
//               </button>
//             </div>
//           </div>

//           {!isMinimized && (
//             <>
//               {/* Messages Area */}
//               <div className="chatbot-messages">
//                 {messages.length === 0 ? (
//                   <div className="welcome-message">
//                     <div className="welcome-content">
//                       <Bot size={48} className="welcome-icon" />
//                       <h3>Welcome to Banking Assistant</h3>
//                       <p>Ask about balances, transfers, cards, support and more—available 24/7.</p>
//                       <button onClick={startChat} className="start-btn">
//                         Start Conversation
//                       </button>
//                       <div className="quick-suggestions">
//                         <button className="chip" onClick={() => sendMessage('Check account balance')}>
//                           Check balance
//                         </button>
//                         <button className="chip" onClick={() => sendMessage('Transfer money')}>
//                           Transfer money
//                         </button>
//                         <button className="chip" onClick={() => sendMessage('Credit card bill')}>
//                           Card bill
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ) : (
//                   messages.map((message, index) => (
//                     <div 
//                       key={message.id || index} 
//                       className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}
//                     >
//                       <div className="message-avatar">
//                         {message.isUser ? <User size={14} /> : <Bot size={14} />}
//                       </div>
//                       <div className="message-content">
//                         <div className="message-bubble">
//                           <div className="message-text">
//                             {message.isUser ? message.text : formatBotMessage(message.text)}
//                           </div>
//                           <div className="message-meta">
//                             <span className="time">
//                               <Clock size={12} /> {formatTime(message.timestamp)}
//                             </span>
//                             {message.isUser && (
//                               <span className="sent">
//                                 <Check size={12} /> Sent
//                               </span>
//                             )}
//                             {message.error && (
//                               <button 
//                                 className="retry"
//                                 onClick={() => sendMessage('Hello')}
//                                 title="Retry"
//                               >
//                                 <RefreshCw size={12} /> Retry
//                               </button>
//                             )}
//                           </div>
//                         </div>

//                         {/* Show options if this is the last bot message */}
//                         {!message.isUser && 
//                          index === messages.length - 1 && 
//                          options.length > 0 && (
//                           <div className="message-options">
//                             {options.map((option, optIndex) => (
//                               <button 
//                                 key={`${option.text}-${optIndex}`}
//                                 className="option-btn"
//                                 onClick={() => handleOptionClick(option)}
//                               >
//                                 {option.text}
//                               </button>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   ))
//                 )}

//                 {/* Typing Indicator */}
//                 {isLoading && (
//                   <div className="message bot-message">
//                     <div className="message-avatar">
//                       <Bot size={14} />
//                     </div>
//                     <div className="message-content">
//                       <div className="message-bubble">
//                         <div className="typing-indicator">
//                           <span></span>
//                           <span></span>
//                           <span></span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
                
//                 <div ref={messagesEndRef} />
//               </div>

//               {/* Input Area */}
//               {showInput && messages.length > 0 && (
//                 <div className="chatbot-input">
//                   <form className="input-form" onSubmit={handleInputSubmit}>
//                     <input
//                       type="text"
//                       value={inputMessage}
//                       onChange={(e) => setInputMessage(e.target.value)}
//                       onKeyPress={handleKeyPress}
//                       placeholder="Type your message..."
//                       className="message-input"
//                       disabled={isLoading}
//                     />
//                     <button 
//                       type="submit"
//                       className="send-btn"
//                       disabled={!inputMessage.trim() || isLoading}
//                     >
//                       <Send size={16} />
//                     </button>
//                   </form>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       )}

//       {/* Error Toast */}
//       {errorToast && (
//         <div className="toast error">
//           {errorToast}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Chatbot;


import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  MessageCircle, X, Send, User, Bot, Minimize2, Maximize2,
  RefreshCw, Clock, Check, Shield, AlertCircle, Loader, 
  Wifi, WifiOff, CheckCircle
} from 'lucide-react';

const Chatbot = () => {
  // State management
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [sessionId, setSessionId] = useState(null);
  const [options, setOptions] = useState([]);
  const [showInput, setShowInput] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [currentState, setCurrentState] = useState('INITIAL');
  const [userName, setUserName] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [lastFailedMessage, setLastFailedMessage] = useState(null);
  
  // Refs
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Constants
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  const MAX_RETRY_ATTEMPTS = 3;
  const MESSAGE_TIMEOUT = 30000; // 30 seconds
  const MAX_MESSAGE_LENGTH = 500;

  // Scroll to bottom when messages change
  const scrollToBottom = useCallback(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, options, scrollToBottom]);

  // Focus input when needed
  useEffect(() => {
    if (isOpen && showInput && inputRef.current && !isLoading) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showInput, options, isLoading]);

  // Load persisted session on mount
  useEffect(() => {
    const savedSessionId = localStorage.getItem('chatbot_session_id');
    const savedUserName = localStorage.getItem('chatbot_user_name');
    
    if (savedSessionId) {
      setSessionId(savedSessionId);
      setUserName(savedUserName || '');
      loadChatHistory(savedSessionId);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // API call with proper error handling and timeout
  const apiCall = async (url, options = {}) => {
    // Cancel previous request if exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();

    try {
      setConnectionStatus('connecting');
      
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        signal: abortControllerRef.current.signal,
        timeout: MESSAGE_TIMEOUT,
        ...options
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      setConnectionStatus('connected');
      setRetryCount(0); // Reset retry count on success
      return await response.json();

    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request was cancelled');
      }
      
      setConnectionStatus('error');
      console.error('API Error:', error);
      throw error;
    }
  };

  // Load chat history
  const loadChatHistory = async (sessionId) => {
    try {
      const data = await apiCall(`${API_BASE_URL}/api/chat/history/${sessionId}`);
      
      if (data.history && Array.isArray(data.history) && data.history.length > 0) {
        const formattedMessages = data.history.map((msg, index) => ({
          id: `history-${index}`,
          text: msg.message || '',
          isUser: Boolean(msg.is_user),
          timestamp: new Date(msg.timestamp),
          fromHistory: true
        }));
        
        setMessages(formattedMessages);
        
        // Set user name and state from session info
        if (data.session_info) {
          if (data.session_info.user_name) {
            setUserName(data.session_info.user_name);
            localStorage.setItem('chatbot_user_name', data.session_info.user_name);
          }
          setCurrentState(data.session_info.current_state || 'INITIAL');
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      showError('Could not load previous conversation. Starting fresh.');
      // Don't fail completely - just start a new session
      clearSession();
    }
  };

  // Show error message
  const showError = (message, duration = 5000) => {
    setError(message);
    setTimeout(() => setError(null), duration);
  };

  // Add message with validation
  const addMessage = (text, isUser = false, options = {}) => {
    if (!text || typeof text !== 'string') {
      console.error('Invalid message text:', text);
      return null;
    }

    const message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: text.trim(),
      isUser,
      timestamp: new Date(),
      ...options
    };
    
    setMessages(prev => {
      // Prevent duplicate messages
      const isDuplicate = prev.some(msg => 
        msg.text === message.text && 
        msg.isUser === message.isUser && 
        Math.abs(new Date(msg.timestamp) - message.timestamp) < 1000
      );
      
      if (isDuplicate) {
        return prev;
      }
      
      return [...prev, message];
    });
    
    return message;
  };

  // Validate input message
  const validateMessage = (message) => {
    if (!message || typeof message !== 'string') {
      return { valid: false, error: 'Message cannot be empty' };
    }

    const trimmed = message.trim();
    
    if (trimmed.length === 0) {
      return { valid: false, error: 'Message cannot be empty' };
    }
    
    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return { valid: false, error: `Message too long. Maximum ${MAX_MESSAGE_LENGTH} characters allowed.` };
    }

    // Check for potential injection attempts
    const dangerousPatterns = [
      /<script/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /<iframe/i
    ];

    if (dangerousPatterns.some(pattern => pattern.test(trimmed))) {
      return { valid: false, error: 'Invalid characters in message' };
    }

    return { valid: true, message: trimmed };
  };

  // Send message with comprehensive error handling
  const sendMessage = async (message, action = null) => {
    // Validate inputs
    if (!message && !action) {
      showError('No message or action provided');
      return;
    }

    if (isLoading) {
      showError('Please wait for the current message to be processed');
      return;
    }

    // Validate message if provided
    if (message) {
      const validation = validateMessage(message);
      if (!validation.valid) {
        showError(validation.error);
        return;
      }
      message = validation.message;
    }

    setIsLoading(true);
    setError(null);
    setLastFailedMessage(null);

    // Add user message if it's a text message
    if (message && !action) {
      addMessage(message, true);
      setInputMessage('');
    }

    const currentRetryCount = retryCount;

    try {
      const payload = {
        session_id: sessionId,
        message: message || null,
        action: action || null
      };

      console.log('Sending payload:', payload); // Debug log

      const data = await apiCall(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      console.log('Received data:', data); // Debug log

      // Validate response
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response format from server');
      }

      // Handle session ID
      if (data.session_id && !sessionId) {
        setSessionId(data.session_id);
        localStorage.setItem('chatbot_session_id', data.session_id);
      }

      // Handle bot response
      if (data.bot_response && typeof data.bot_response === 'string') {
        addMessage(data.bot_response, false, { 
          formatted: true,
          state: data.state 
        });
      }

      // Update state
      if (data.state) {
        setCurrentState(data.state);
      }

      // Update UI state
      setOptions(Array.isArray(data.options) ? data.options : []);
      setShowInput(data.show_input !== false);

      // Handle conversation end
      if (data.state === 'ENDED') {
        setTimeout(() => {
          setOptions([]);
          setShowInput(false);
        }, 3000);
      }

      // Extract user name from conversation
      if (data.state === 'SHOW_MENU' && message && currentState === 'ASK_NAME') {
        setUserName(message);
        localStorage.setItem('chatbot_user_name', message);
      }

    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage = error.message || 'An unexpected error occurred';
      
      // Store failed message for retry
      setLastFailedMessage({ message, action });
      
      // Handle different types of errors
      if (error.message.includes('fetch')) {
        addMessage(
          'Connection error. Please check your internet connection.',
          false,
          { error: true, canRetry: true }
        );
        showError('Connection error. Click retry to try again.');
      } else if (error.message.includes('timeout')) {
        addMessage(
          'Request timed out. Please try again.',
          false,
          { error: true, canRetry: true }
        );
        showError('Request timed out. Please try again.');
      } else if (error.message.includes('session')) {
        addMessage(
          'Session expired. Please start a new conversation.',
          false,
          { error: true, canRetry: false }
        );
        showError('Session expired. Starting new conversation.');
        setTimeout(() => {
          clearSession();
          startChat();
        }, 2000);
      } else {
        addMessage(
          `Sorry, I encountered an error: ${errorMessage}`,
          false,
          { error: true, canRetry: currentRetryCount < MAX_RETRY_ATTEMPTS }
        );
        showError(errorMessage);
      }

      setRetryCount(prev => prev + 1);
    }

    setIsLoading(false);
  };

  // Retry last failed message
  const retryLastMessage = () => {
    if (lastFailedMessage && retryCount < MAX_RETRY_ATTEMPTS) {
      sendMessage(lastFailedMessage.message, lastFailedMessage.action);
    } else {
      showError('Maximum retry attempts reached. Please start a new conversation.');
    }
  };

  // Clear session data
  const clearSession = () => {
    localStorage.removeItem('chatbot_session_id');
    localStorage.removeItem('chatbot_user_name');
    setSessionId(null);
    setUserName('');
    setCurrentState('INITIAL');
    setMessages([]);
    setOptions([]);
    setError(null);
    setRetryCount(0);
    setLastFailedMessage(null);
  };

  // Start new chat
  const startChat = () => {
    if (isLoading) {
      showError('Please wait for the current operation to complete');
      return;
    }
    
    setMessages([]);
    setOptions([]);
    setShowInput(true);
    setError(null);
    setRetryCount(0);
    setLastFailedMessage(null);
    sendMessage(null, 'start');
  };

  // Handle option click
  const handleOptionClick = (option) => {
    if (!option || isLoading) {
      return;
    }

    // Validate option
    if (!option.text || !option.id) {
      showError('Invalid option selected');
      return;
    }

    // Add user message for option selection
    addMessage(option.text, true);

    // Send appropriate action
    if (option.action) {
      sendMessage(null, option.action);
    } else if (option.id) {
      sendMessage(null, `menu_${option.id}`);
    }
  };

  // Handle input submission
  const handleInputSubmit = () => {
    const validation = validateMessage(inputMessage);
    if (!validation.valid) {
      showError(validation.error);
      return;
    }

    if (!isLoading) {
      sendMessage(validation.message);
    }
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleInputSubmit();
    } else if (e.key === 'Escape') {
      setInputMessage('');
    }
  };

  // Reset session
  const resetSession = () => {
    if (isLoading) {
      showError('Please wait for the current operation to complete');
      return;
    }
    
    clearSession();
    startChat();
  };

  // Format bot message with proper sanitization
  const formatBotMessage = (text) => {
    if (!text || typeof text !== 'string') return 'Invalid message';

    // Sanitize text - remove potential HTML/JS
    const sanitized = text
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>?/gm, '');

    // Handle bold formatting safely
    const parts = sanitized.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const boldText = part.slice(2, -2);
        return React.createElement('strong', { key: index }, boldText);
      }
      
      // Handle line breaks
      return part.split('\n').map((line, lineIndex) => 
        React.createElement(React.Fragment, { key: `${index}-${lineIndex}` }, [
          lineIndex > 0 && React.createElement('br', { key: `br-${lineIndex}` }),
          line
        ])
      );
    });
  };

  // Format time safely
  const formatTime = (date) => {
    try {
      const d = date instanceof Date ? date : new Date(date);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return '';
    }
  };

  // Get connection status indicator
  const getConnectionStatusIcon = () => {
    switch (connectionStatus) {
      case 'connecting':
        return React.createElement(Loader, { 
          size: 12, 
          className: "animate-spin text-yellow-500" 
        });
      case 'error':
        return React.createElement(WifiOff, { 
          size: 12, 
          className: "text-red-500" 
        });
      default:
        return React.createElement(Wifi, { 
          size: 12, 
          className: "text-green-500" 
        });
    }
  };

  // Get status text
  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connecting':
        return 'Connecting...';
      case 'error':
        return 'Connection Error';
      default:
        return 'Online';
    }
  };

  return React.createElement('div', { className: "fixed bottom-4 right-4 z-50" }, [
    // Error Toast
    error && React.createElement('div', {
      key: 'error-toast',
      className: "mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg shadow-lg max-w-sm animate-slide-up"
    }, [
      React.createElement('div', {
        key: 'error-content',
        className: "flex items-start justify-between"
      }, [
        React.createElement('div', {
          key: 'error-text',
          className: "flex items-start"
        }, [
          React.createElement(AlertCircle, { 
            key: 'error-icon',
            size: 16, 
            className: "mr-2 mt-0.5 flex-shrink-0" 
          }),
          React.createElement('span', {
            key: 'error-message',
            className: "text-sm"
          }, error)
        ]),
        React.createElement('button', {
          key: 'error-close',
          className: "ml-2 text-red-400 hover:text-red-600",
          onClick: () => setError(null),
          'aria-label': 'Close error'
        }, React.createElement(X, { size: 14 }))
      ])
    ]),

    // Floating Button
    !isOpen && React.createElement('button', {
      key: 'floating-button',
      className: "bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 relative",
      onClick: () => setIsOpen(true),
      'aria-label': 'Open Banking Assistant',
      disabled: isLoading
    }, [
      React.createElement(MessageCircle, { key: 'chat-icon', size: 24 }),
      React.createElement('div', {
        key: 'notification-badge',
        className: "absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse"
      }, '💬')
    ]),

    // Chat Window
    isOpen && React.createElement('div', {
      key: 'chat-window',
      className: `bg-white rounded-lg shadow-2xl border transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      } flex flex-col`
    }, [
      // Header
      React.createElement('div', {
        key: 'header',
        className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-lg"
      }, [
        React.createElement('div', {
          key: 'header-content',
          className: "flex items-center justify-between"
        }, [
          React.createElement('div', {
            key: 'header-info',
            className: "flex items-center space-x-3"
          }, [
            React.createElement('div', {
              key: 'bot-avatar',
              className: "bg-white/20 rounded-full p-2"
            }, React.createElement(Bot, { size: 20 })),
            React.createElement('div', { key: 'header-text' }, [
              React.createElement('h4', {
                key: 'title',
                className: "font-semibold"
              }, 'Banking Assistant'),
              React.createElement('div', {
                key: 'status',
                className: "flex items-center space-x-1 text-xs opacity-90"
              }, [
                getConnectionStatusIcon(),
                React.createElement('span', {
                  key: 'status-text',
                  className: "capitalize"
                }, getStatusText())
              ])
            ])
          ]),
          
          React.createElement('div', {
            key: 'header-actions',
            className: "flex items-center space-x-1"
          }, [
            React.createElement('button', {
              key: 'reset-button',
              className: "p-1 hover:bg-white/20 rounded transition-colors",
              onClick: resetSession,
              title: "New session",
              'aria-label': "Start a new session",
              disabled: isLoading
            }, React.createElement(Shield, { size: 16 })),
            React.createElement('button', {
              key: 'minimize-button',
              className: "p-1 hover:bg-white/20 rounded transition-colors",
              onClick: () => setIsMinimized(!isMinimized),
              'aria-label': isMinimized ? 'Maximize' : 'Minimize'
            }, isMinimized ? 
              React.createElement(Maximize2, { size: 16 }) : 
              React.createElement(Minimize2, { size: 16 })
            ),
            React.createElement('button', {
              key: 'close-button',
              className: "p-1 hover:bg-white/20 rounded transition-colors",
              onClick: () => setIsOpen(false),
              'aria-label': "Close chat"
            }, React.createElement(X, { size: 16 }))
          ])
        ])
      ]),

      // Messages Area (only show when not minimized)
      !isMinimized && React.createElement('div', {
        key: 'messages-area',
        className: "flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
      }, [
        // Welcome screen or messages
        messages.length === 0 ? React.createElement('div', {
          key: 'welcome-screen',
          className: "text-center py-8"
        }, [
          React.createElement(Bot, {
            key: 'welcome-icon',
            size: 48,
            className: "mx-auto text-gray-400 mb-4"
          }),
          React.createElement('h3', {
            key: 'welcome-title',
            className: "text-lg font-semibold text-gray-700 mb-2"
          }, 'Welcome to Banking Assistant'),
          React.createElement('p', {
            key: 'welcome-description',
            className: "text-gray-500 mb-6"
          }, 'Get instant help with your banking needs - available 24/7'),
          React.createElement('button', {
            key: 'start-button',
            onClick: startChat,
            className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
            disabled: isLoading
          }, isLoading ? 'Starting...' : 'Start Conversation'),
          
          // Quick action buttons
          React.createElement('div', {
            key: 'quick-actions',
            className: "mt-6 flex flex-wrap gap-2 justify-center"
          }, [
            React.createElement('button', {
              key: 'quick-balance',
              className: "bg-white hover:bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border transition-colors",
              onClick: () => {
                startChat();
                setTimeout(() => sendMessage('Check balance'), 1500);
              },
              disabled: isLoading
            }, 'Check Balance'),
            React.createElement('button', {
              key: 'quick-transfer',
              className: "bg-white hover:bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border transition-colors",
              onClick: () => {
                startChat();
                setTimeout(() => sendMessage('Transfer money'), 1500);
              },
              disabled: isLoading
            }, 'Transfer Money'),
            React.createElement('button', {
              key: 'quick-info',
              className: "bg-white hover:bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border transition-colors",
              onClick: () => {
                startChat();
                setTimeout(() => sendMessage('Account info'), 1500);
              },
              disabled: isLoading
            }, 'Account Info')
          ])
        ]) : 
        
        // Messages list
        messages.map((message) => 
          React.createElement('div', {
            key: message.id,
            className: `flex ${message.isUser ? 'justify-end' : 'justify-start'} items-end space-x-2`
          }, [
            // Bot avatar (for bot messages)
            !message.isUser && React.createElement('div', {
              key: 'bot-avatar',
              className: "bg-blue-600 text-white rounded-full p-2 mb-1 flex-shrink-0"
            }, React.createElement(Bot, { size: 14 })),
            
            // Message content
            React.createElement('div', {
              key: 'message-content',
              className: `max-w-xs lg:max-w-sm ${message.isUser ? 'order-1' : 'order-2'}`
            }, [
              React.createElement('div', {
                key: 'message-bubble',
                className: `p-3 rounded-lg ${
                  message.isUser 
                    ? 'bg-blue-600 text-white' 
                    : message.error 
                      ? 'bg-red-100 text-red-800 border border-red-200'
                      : 'bg-white text-gray-800 shadow-sm border'
                }`
              }, [
                React.createElement('div', {
                  key: 'message-text',
                  className: "text-sm"
                }, message.isUser ? message.text : formatBotMessage(message.text)),
                
                React.createElement('div', {
                  key: 'message-meta',
                  className: "flex items-center justify-between mt-1 text-xs opacity-70"
                }, [
                  React.createElement('span', {
                    key: 'timestamp',
                    className: "flex items-center"
                  }, [
                    React.createElement(Clock, { 
                      key: 'clock-icon',
                      size: 10, 
                      className: "mr-1" 
                    }),
                    formatTime(message.timestamp)
                  ]),
                  message.isUser && React.createElement('span', {
                    key: 'sent-indicator',
                    className: "flex items-center"
                  }, [
                    React.createElement(CheckCircle, { 
                      key: 'check-icon',
                      size: 10, 
                      className: "mr-1" 
                    }),
                    'Sent'
                  ]),
                  message.error && message.canRetry && React.createElement('button', {
                    key: 'retry-button',
                    onClick: retryLastMessage,
                    className: "flex items-center text-red-600 hover:text-red-800 transition-colors",
                    disabled: isLoading
                  }, [
                    React.createElement(RefreshCw, { 
                      key: 'retry-icon',
                      size: 10, 
                      className: "mr-1" 
                    }),
                    'Retry'
                  ])
                ])
              ]),
              
              // Options (show only for last bot message)
              !message.isUser && 
              messages[messages.length - 1].id === message.id && 
              options.length > 0 && 
              React.createElement('div', {
                key: 'message-options',
                className: "mt-3 space-y-2"
              }, options.map((option, index) => 
                React.createElement('button', {
                  key: `${option.text}-${index}`,
                  className: "block w-full text-left p-2 bg-white hover:bg-blue-50 border border-gray-200 rounded-lg text-sm transition-colors hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed",
                  onClick: () => handleOptionClick(option),
                  disabled: isLoading
                }, option.text)
              ))
            ]),
            
            // User avatar (for user messages)
            message.isUser && React.createElement('div', {
              key: 'user-avatar',
              className: "bg-gray-300 text-gray-600 rounded-full p-2 mb-1 order-2 flex-shrink-0"
            }, React.createElement(User, { size: 14 }))
          ])
        ),

        // Typing Indicator
        isLoading && React.createElement('div', {
          key: 'typing-indicator',
          className: "flex justify-start items-end space-x-2"
        }, [
          React.createElement('div', {
            key: 'typing-avatar',
            className: "bg-blue-600 text-white rounded-full p-2 mb-1"
          }, React.createElement(Bot, { size: 14 })),
          React.createElement('div', {
            key: 'typing-animation',
            className: "bg-white rounded-lg p-3 shadow-sm border"
          }, React.createElement('div', {
            key: 'typing-dots',
            className: "flex space-x-1"
          }, [
            React.createElement('div', {
              key: 'dot1',
              className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            }),
            React.createElement('div', {
              key: 'dot2',
              className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce",
              style: { animationDelay: '0.1s' }
            }),
            React.createElement('div', {
              key: 'dot3',
              className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce",
              style: { animationDelay: '0.2s' }
            })
          ]))
        ]),
        
        // Scroll anchor
        React.createElement('div', {
          key: 'scroll-anchor',
          ref: messagesEndRef
        })
      ]),

      // Input Area (only show when not minimized)
      !isMinimized && showInput && messages.length > 0 && React.createElement('div', {
        key: 'input-area',
        className: "border-t bg-white p-4 rounded-b-lg"
      }, [
        React.createElement('div', {
          key: 'input-container',
          className: "flex space-x-2"
        }, [
          React.createElement('input', {
            key: 'message-input',
            ref: inputRef,
            type: 'text',
            value: inputMessage,
            onChange: (e) => setInputMessage(e.target.value),
            onKeyPress: handleKeyPress,
            placeholder: currentState === 'ASK_NAME' ? 'Enter your name...' : 'Type your message...',
            className: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed",
            disabled: isLoading,
            maxLength: MAX_MESSAGE_LENGTH,
            autoComplete: 'off',
            'aria-label': 'Type your message'
          }),
          React.createElement('button', {
            key: 'send-button',
            onClick: handleInputSubmit,
            className: `px-4 py-2 rounded-lg text-white font-medium transition-colors ${
              inputMessage.trim() && !isLoading
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-gray-300 cursor-not-allowed'
            }`,
            disabled: !inputMessage.trim() || isLoading,
            'aria-label': 'Send message'
          }, isLoading ? 
            React.createElement(Loader, { 
              key: 'send-loader',
              size: 16, 
              className: "animate-spin" 
            }) :
            React.createElement(Send, { 
              key: 'send-icon',
              size: 16 
            })
          )
        ]),
        
        // Character counter and footer
        React.createElement('div', {
          key: 'input-footer',
          className: "mt-2 flex items-center justify-between text-xs text-gray-500"
        }, [
          React.createElement('span', {
            key: 'char-counter',
            className: inputMessage.length > MAX_MESSAGE_LENGTH * 0.8 ? 'text-orange-500' : ''
          }, `${inputMessage.length}/${MAX_MESSAGE_LENGTH}`),
          React.createElement('span', {
            key: 'powered-by',
            className: "text-center"
          }, 'Powered by Banking Assistant AI')
        ])
      ])
    ])
  ]);
};

export default Chatbot;