import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 1, text: "Hi! I'm your HR Assistant.", isUser: false },
  { id: 2, text: "I can help you with leave balances, payslips, or company policies.", isUser: false },
  { id: 3, text: "How can I help you today?", isUser: false },
];

export function HRChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { id: Date.now(), text: inputValue, isUser: true };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      let responseText = "I'm your HR assistant. I can help with leave, payslip, or policy questions.";
      const lower = userMsg.text.toLowerCase();
      
      if (lower.includes("leave")) {
        responseText = "You currently have 12 days of annual leave and 4 days of sick leave remaining.";
      } else if (lower.includes("payslip") || lower.includes("pay")) {
        responseText = "Your latest payslip for the current month is ready to view in the Payroll portal.";
      } else if (lower.includes("policy") || lower.includes("handbook")) {
        responseText = "Our HR policies are available in the company handbook. Let me know if you need a specific section.";
      } else if (lower.includes("performance") || lower.includes("review")) {
        responseText = "Your last performance review was rated 4.2/5.0. You're doing great!";
      }

      setMessages(prev => [...prev, { id: Date.now(), text: responseText, isUser: false }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="origin-bottom-right"
          >
            <Card className="w-[380px] h-[500px] flex flex-col shadow-2xl border-primary/20">
              <div className="flex items-center justify-between p-4 border-b bg-primary/5 rounded-t-xl">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/20 p-2 rounded-full">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">HR Assistant</h3>
                </div>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full" onClick={() => setIsOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="flex flex-col gap-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-2 max-w-[85%] ${msg.isUser ? "self-end flex-row-reverse" : "self-start"}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.isUser ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                        {msg.isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className={`px-4 py-2 rounded-2xl text-sm ${msg.isUser ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-2 max-w-[85%] self-start">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-muted text-muted-foreground">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl bg-muted rounded-tl-sm flex items-center gap-1">
                        <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                        <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                        <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="p-4 border-t bg-background rounded-b-xl">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-2"
                >
                  <Input 
                    placeholder="Type a message..." 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 rounded-full px-4 border-primary/20 focus-visible:ring-primary/30"
                  />
                  <Button type="submit" size="icon" className="rounded-full shrink-0 shadow-md">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <Button 
              size="icon" 
              className="w-14 h-14 rounded-full shadow-2xl shadow-primary/40 hover:-translate-y-1 transition-transform"
              onClick={() => setIsOpen(true)}
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
