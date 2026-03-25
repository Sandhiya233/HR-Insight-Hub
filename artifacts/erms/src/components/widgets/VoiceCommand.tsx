import { useState, useEffect } from "react";
import { Mic, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function VoiceCommand() {
  const [isListening, setIsListening] = useState(false);
  const [recognizedCommand, setRecognizedCommand] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (isListening) {
      const timer = setTimeout(() => {
        setRecognizedCommand("Apply Leave");
        
        setTimeout(() => {
          setIsListening(false);
          setRecognizedCommand("");
          toast({
            title: "Command Executed",
            description: "Navigating to Leave Application form...",
          });
        }, 1500);

      }, 2500);
      
      return () => clearTimeout(timer);
    }
  }, [isListening, toast]);

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => setIsListening(true)}
        className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        title="Voice Command"
      >
        <Mic className="w-5 h-5" />
      </Button>

      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm"
          >
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-6 right-6 w-12 h-12 rounded-full"
              onClick={() => { setIsListening(false); setRecognizedCommand(""); }}
            >
              <X className="w-6 h-6 text-muted-foreground" />
            </Button>

            <div className="flex flex-col items-center gap-8 max-w-md text-center">
              <div className="relative flex items-center justify-center w-40 h-40">
                {/* Ripples */}
                {!recognizedCommand && (
                  <>
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-primary/20"
                      animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                    />
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-primary/30"
                      animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.5 }}
                    />
                  </>
                )}
                
                <div className={`relative z-10 flex items-center justify-center w-24 h-24 rounded-full shadow-2xl transition-colors duration-500 ${recognizedCommand ? 'bg-green-500 text-white' : 'bg-primary text-primary-foreground'}`}>
                  {recognizedCommand ? (
                    <CheckCircle2 className="w-10 h-10" />
                  ) : (
                    <Mic className="w-10 h-10" />
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-display font-bold text-foreground">
                  {recognizedCommand ? "Command Recognized" : "Listening..."}
                </h2>
                
                {recognizedCommand ? (
                  <p className="text-xl text-green-600 dark:text-green-400 font-medium">"{recognizedCommand}"</p>
                ) : (
                  <p className="text-muted-foreground text-lg">
                    Try saying <span className="font-semibold text-foreground">"Apply Leave"</span> or <span className="font-semibold text-foreground">"View Payslip"</span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
