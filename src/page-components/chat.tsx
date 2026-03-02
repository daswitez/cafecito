"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Search, Phone, Video, MoreVertical, Smile } from "lucide-react";
import { useState } from "react";

interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: string;
  sender: "me" | "other";
  text: string;
  time: string;
}

const contacts: ChatContact[] = [
  {
    id: "1",
    name: "María López",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastMessage: "¡Gracias por tu apoyo! 💜",
    time: "12:30",
    unread: 2,
    online: true,
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    avatar: "https://i.pravatar.cc/150?img=3",
    lastMessage: "El nuevo contenido está listo",
    time: "11:45",
    unread: 0,
    online: true,
  },
  {
    id: "3",
    name: "Ana Gutiérrez",
    avatar: "https://i.pravatar.cc/150?img=5",
    lastMessage: "¿Cuándo subes el tutorial?",
    time: "Ayer",
    unread: 1,
    online: false,
  },
];

const messages: Message[] = [
  { id: "1", sender: "other", text: "¡Hola! ¿Cómo estás? 👋", time: "12:00" },
  {
    id: "2",
    sender: "me",
    text: "¡Hola María! Todo bien, me encantó tu último post",
    time: "12:05",
  },
  {
    id: "3",
    sender: "other",
    text: "¡Gracias! Estoy trabajando en algo nuevo que te va a encantar",
    time: "12:10",
  },
  {
    id: "4",
    sender: "me",
    text: "¡Qué emoción! ¿De qué se trata?",
    time: "12:15",
  },
  {
    id: "5",
    sender: "other",
    text: "Es una serie de tutoriales avanzados de ilustración digital. Voy a compartir todas mis técnicas 🎨",
    time: "12:20",
  },
  {
    id: "6",
    sender: "other",
    text: "¡Gracias por tu apoyo! 💜",
    time: "12:30",
  },
];

export default function ChatPage() {
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-[calc(100vh-12rem)] rounded-2xl border border-border bg-card overflow-hidden flex">
          {/* Contacts */}
          <div className="w-80 border-r border-border flex flex-col">
            <div className="p-4 border-b border-border">
              <h2 className="font-bold text-lg mb-3">Mensajes</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar..."
                  className="pl-10 bg-secondary border-border"
                />
              </div>
            </div>

            <ScrollArea className="flex-1">
              {contacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors ${
                    selectedContact.id === contact.id ? "bg-secondary" : ""
                  }`}
                >
                  <div className="relative">
                    <img
                      src={contact.avatar}
                      alt={contact.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {contact.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-card" />
                    )}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="font-medium truncate">
                        {contact.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {contact.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {contact.lastMessage}
                    </p>
                  </div>
                  {contact.unread > 0 && (
                    <Badge className="bg-primary text-primary-foreground w-5 h-5 p-0 flex items-center justify-center text-[10px]">
                      {contact.unread}
                    </Badge>
                  )}
                </button>
              ))}
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={selectedContact.avatar}
                  alt={selectedContact.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-medium">{selectedContact.name}</h3>
                  <p className="text-xs text-green-500">En línea</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === "me" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-2xl ${
                        msg.sender === "me"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : "bg-secondary rounded-bl-md"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p
                        className={`text-[10px] mt-1 ${
                          msg.sender === "me"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Smile className="w-5 h-5" />
                </Button>
                <Input
                  placeholder="Escribe un mensaje..."
                  className="flex-1 bg-secondary border-border"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <Button className="bg-primary hover:bg-primary/90">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
