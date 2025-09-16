"use client"

import { useState } from "react"
import { Avatar, Button, Input } from "@/components/atoms"
import { SearchIcon, MessageIcon, PlusIcon, HomeIcon, ForwardIcon, BackIcon, XIcon, KebabMenuIcon } from "@/icons"

// Mock data for demonstration
const mockContacts = [
  {
    id: "1",
    name: "Patrick Hendricks",
    avatar: "/images/placeholder.svg",
    lastMessage: "hey! there I'm available",
    timestamp: "02:50 PM",
    unreadCount: 0,
    isOnline: true,
    isPinned: true,
    status: "Available"
  },
  {
    id: "2",
    name: "Doris Brown",
    avatar: "/images/placeholder.svg",
    lastMessage: "typing...",
    timestamp: "01:30",
    unreadCount: 0,
    isOnline: true,
    isPinned: true,
    status: "Online"
  },
  {
    id: "3",
    name: "Mark Messer",
    avatar: "/images/placeholder.svg",
    lastMessage: "Images",
    timestamp: "10:30 AM",
    unreadCount: 2,
    isOnline: false,
    isPinned: false,
    status: "Last seen 2h ago"
  },
  {
    id: "4",
    name: "Sarah Wilson",
    avatar: "/images/placeholder.svg",
    lastMessage: "Thanks for the update!",
    timestamp: "Yesterday",
    unreadCount: 0,
    isOnline: false,
    isPinned: false,
    status: "Last seen yesterday"
  },
  {
    id: "5",
    name: "John Doe",
    avatar: "/images/placeholder.svg",
    lastMessage: "Let me check and get back to you",
    timestamp: "2 days ago",
    unreadCount: 0,
    isOnline: false,
    isPinned: false,
    status: "Last seen 2 days ago"
  }
]

const mockMessages = [
  {
    id: "1",
    sender: "Doris Brown",
    avatar: "/images/placeholder.svg",
    content: "Hey! How are you doing today? I wanted to ask about the product you listed.",
    timestamp: "12:45 PM",
    isOwn: false,
    type: "text"
  },
  {
    id: "2",
    sender: "Patricia Smith",
    avatar: "/images/placeholder.svg",
    content: "Hi Doris! I'm doing great, thanks for asking. The product is still available and in excellent condition.",
    timestamp: "12:47 PM",
    isOwn: true,
    type: "text"
  },
  {
    id: "3",
    sender: "Doris Brown",
    avatar: "/images/placeholder.svg",
    content: "Perfect! Can you tell me more about the measurements and shipping options?",
    timestamp: "12:48 PM",
    isOwn: false,
    type: "text"
  },
  {
    id: "4",
    sender: "Patricia Smith",
    avatar: "/images/placeholder.svg",
    content: "Of course! The measurements are 36-24-36 inches and I offer free shipping within the city.",
    timestamp: "12:50 PM",
    isOwn: true,
    type: "text"
  }
]

export const UserMessagesSection = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState(mockContacts[1])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredContacts = mockContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", messageInput)
      setMessageInput("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleContactSelect = (contact: typeof mockContacts[0]) => {
    setSelectedContact(contact)
    // Close sidebar on mobile after selecting a contact
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-white">
      {/* Navigation Header - Back to Dashboard */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <button 
              onClick={() => window.history.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-3 flex items-center justify-center"
            >
              <BackIcon size={20} />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Messages</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <KebabMenuIcon size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)] relative">
        {/* Mobile Menu Button - Only visible on mobile */}
        <div className="lg:hidden absolute top-4 left-4 z-20">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-3 bg-white rounded-xl shadow-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200 hover:shadow-xl"
          >
            {isSidebarOpen ? <XIcon size={20} /> : <BackIcon size={20} />}
          </button>
        </div>

        {/* Left Sidebar - Chat List */}
        <div className={`
          fixed lg:relative inset-0 z-10
          w-full lg:w-80 
          transform transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-white lg:bg-gradient-to-b from-white to-gray-50 flex flex-col
          shadow-2xl lg:shadow-none
        `}>
          {/* Header */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-[#fe7f02] to-orange-500 text-white">
            <div className="flex items-center justify-between lg:block">
              <div>
                <h2 className="text-2xl font-bold mb-2">Chats</h2>
                <p className="text-orange-100 text-sm">Stay connected with your community</p>
              </div>
              
              {/* Mobile close button */}
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-white/20 rounded-xl transition-colors"
              >
                <XIcon size={20} />
              </button>
            </div>
            
            {/* Search Bar */}
            <div className="relative mt-4">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-0 bg-white/20 backdrop-blur-sm text-white placeholder-orange-200 focus:bg-white/30 focus:ring-2 focus:ring-white/50 rounded-xl"
              />
            </div>
          </div>

          {/* Pinned/Recent Contacts */}
          <div className="p-4 border-b border-gray-100 bg-white">
            <h3 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">Pinned</h3>
            <div className="flex gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
              {mockContacts.filter(c => c.isPinned).map(contact => (
                <div
                  key={contact.id}
                  className={`flex flex-col items-center cursor-pointer p-3 rounded-2xl transition-all duration-200 flex-shrink-0 group ${
                    selectedContact?.id === contact.id 
                      ? 'bg-orange-100 ring-2 ring-orange-300 shadow-lg' 
                      : 'hover:bg-gray-50 hover:shadow-md'
                  }`}
                  onClick={() => handleContactSelect(contact)}
                >
                  <div className="relative">
                    <Avatar src={contact.avatar} size="large" />
                    {contact.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-3 border-white rounded-full shadow-lg"></div>
                    )}
                  </div>
                  <span className="text-xs text-gray-700 mt-2 font-medium text-center max-w-[60px] truncate">
                    {contact.name.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto p-2">
            <h3 className="text-sm font-semibold text-gray-600 mb-3 px-2 uppercase tracking-wide">Recent</h3>
            {filteredContacts.map(contact => (
              <div
                key={contact.id}
                className={`flex items-center p-3 cursor-pointer transition-all duration-200 rounded-xl mx-2 mb-2 group ${
                  selectedContact?.id === contact.id 
                    ? 'bg-gradient-to-r from-orange-50 to-orange-100 ring-2 ring-orange-200 shadow-lg' 
                    : 'hover:bg-gray-50 hover:shadow-md'
                }`}
                onClick={() => handleContactSelect(contact)}
              >
                <div className="relative mr-3">
                  <Avatar src={contact.avatar} size="large" />
                  {contact.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-3 border-white rounded-full shadow-lg"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{contact.name}</h3>
                    <span className="text-xs text-gray-500 font-medium">{contact.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate mb-1">{contact.lastMessage}</p>
                  <span className="text-xs text-gray-400">{contact.status}</span>
                </div>
                
                {contact.unreadCount > 0 && (
                  <div className="ml-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg">
                    {contact.unreadCount}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Main Area - Active Chat */}
        <div className="flex-1 flex flex-col bg-white min-w-0">
          {/* Chat Header */}
          <div className="p-4 lg:p-6 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Avatar src={selectedContact?.avatar} size="large" />
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">{selectedContact?.name}</h3>
                  <div className="flex items-center">
                    {selectedContact?.isOnline ? (
                      <>
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                        <span className="text-sm text-green-600 font-medium">Online now</span>
                      </>
                    ) : (
                      <span className="text-sm text-gray-500">{selectedContact?.status}</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <span className="text-lg">📞</span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <span className="text-lg">📹</span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <KebabMenuIcon size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 bg-gradient-to-b from-gray-50/50 to-white">
            {mockMessages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex ${message.isOwn ? 'flex-row-reverse' : 'flex-row'} items-end max-w-[280px] sm:max-w-xs lg:max-w-md`}>
                  <Avatar src={message.avatar} size="small" />
                  
                  <div className={`mx-3 px-4 py-3 rounded-2xl shadow-sm ${
                    message.isOwn 
                      ? 'bg-gradient-to-r from-[#fe7f02] to-orange-500 text-white shadow-lg' 
                      : 'bg-white text-gray-900 border border-gray-200 shadow-md'
                  }`}>
                    {message.type === 'voice' ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-current rounded-full mr-2 flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <span className="text-sm lg:text-base font-medium">{message.content}</span>
                      </div>
                    ) : (
                      <span className="text-sm lg:text-base leading-relaxed break-words">{message.content}</span>
                    )}
                  </div>
                  
                  <div className={`text-xs text-gray-400 font-medium mt-2 ${
                    message.isOwn ? 'text-right' : 'text-left'
                  }`}>
                    <span className="text-gray-500">{message.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing indicator */}
            <div className="flex justify-start">
              <div className="flex items-end max-w-[280px] sm:max-w-xs lg:max-w-md">
                <Avatar src={selectedContact?.avatar} size="small" />
                <div className="mx-3 px-4 py-3 rounded-2xl shadow-sm bg-white border border-gray-200 shadow-md">
                  <div className="flex items-center">
                    <span className="text-sm lg:text-base font-medium text-gray-600">typing</span>
                    <div className="flex space-x-1 ml-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message Input Area */}
          <div className="p-4 lg:p-6 border-t border-gray-100 bg-white">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pr-24 py-4 border-2 border-gray-200 focus:border-[#fe7f02] focus:ring-4 focus:ring-orange-100 rounded-2xl text-lg transition-all duration-200"
                />
                
                {/* Attachment Icons */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-[#fe7f02] hover:bg-orange-50 rounded-xl transition-all duration-200">
                    <MessageIcon size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-[#fe7f02] hover:bg-orange-50 rounded-xl transition-all duration-200">
                    <PlusIcon size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-[#fe7f02] hover:bg-orange-50 rounded-xl transition-all duration-200">
                    <HomeIcon size={18} />
                  </button>
                </div>
              </div>
              
              {/* Send Button */}
              <Button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="bg-gradient-to-r from-[#fe7f02] to-orange-500 hover:from-orange-600 hover:to-orange-700 text-white p-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <ForwardIcon size={20} />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-0"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  )
}