import { MessageCircle, X, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function WhatsAppButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const whatsappNumber = "+254726441370";
    const [messages, setMessages] = useState([
        { type: "received", text: "👋 Hello! How can we help you?" },
        { type: "received", text: "Feel free to ask about courses, admissions, or anything else!" }
    ]);

    const sendToWhatsApp = () => {
        if (message.trim()) {
            // Add message to chat
            setMessages([...messages, { type: "sent", text: message }]);

            // Open WhatsApp
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`, '_blank');
            setMessage("");
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen ? (
                <div className="bg-white rounded-2xl shadow-2xl w-[340px] overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-5 duration-300">
                    {/* Header */}
                    <div className="bg-[#075E54] p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-[#075E54]" />
                            </div>
                            <div className="text-white">
                                <p className="font-semibold text-sm">Sycamore Institute</p>
                                <p className="text-xs opacity-90">Online</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Chat Area with WhatsApp Doodle Background */}
                    <div
                        className="h-[350px] overflow-y-auto p-4 space-y-3"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='whatsapp-bg' x='0' y='0' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M20 10 Q30 20 40 10' stroke='%23d1d7db' fill='none' stroke-width='0.5'/%3E%3Cpath d='M60 30 Q70 40 80 30' stroke='%23d1d7db' fill='none' stroke-width='0.5'/%3E%3Ccircle cx='15' cy='60' r='2' fill='%23d1d7db' opacity='0.3'/%3E%3Ccircle cx='85' cy='80' r='2' fill='%23d1d7db' opacity='0.3'/%3E%3Cpath d='M40 70 L45 75 L40 80' stroke='%23d1d7db' fill='none' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='%23e5ddd5'/%3E%3Crect width='100' height='100' fill='url(%23whatsapp-bg)'/%3E%3C/svg%3E")`,
                            backgroundColor: '#e5ddd5'
                        }}
                    >
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg px-3 py-2 shadow-sm ${msg.type === 'sent'
                                        ? 'bg-[#dcf8c6] text-gray-800'
                                        : 'bg-white text-gray-800'
                                    }`}>
                                    <p className="text-sm leading-relaxed">{msg.text}</p>
                                    <p className="text-[10px] text-gray-500 mt-1 text-right">
                                        {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="bg-[#f0f0f0] p-3 border-t border-gray-200">
                        <div className="flex items-end gap-2">
                            <Textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type a message"
                                className="min-h-[45px] max-h-[100px] resize-none bg-white border-none rounded-full px-4 py-3 text-sm focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        sendToWhatsApp();
                                    }
                                }}
                            />
                            <button
                                onClick={sendToWhatsApp}
                                disabled={!message.trim()}
                                className="bg-[#25D366] hover:bg-[#20BA5A] disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full p-3 transition-colors shrink-0"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group"
                    aria-label="Open WhatsApp Chat"
                >
                    <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
                </button>
            )}
        </div>
    );
}
