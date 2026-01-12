"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronRight, BarChart3 } from "lucide-react";

interface AgentInterfaceProps {
    contextData: any;
}

export default function AgentInterface({ contextData }: AgentInterfaceProps) {
    const [isOpen, setIsOpen] = useState(true);
    const [messages, setMessages] = useState<{ role: "agent" | "user"; text: string }[]>([
        { role: "agent", text: "Hello! I’m your Data Insight Agent.\nYou can explore the dashboard by choosing one of the options below:\n\n1️⃣ What is the overall business performance shown in the dashboard?\n2️⃣ Which regions or states are performing best and worst?\n3️⃣ How do different customer segments and product categories perform?\n4️⃣ Where are the profit losses or high-risk areas?\n5️⃣ What actionable insights or recommendations can be derived from this data?\n\nPlease type a number (1–5) to continue." },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const userText = inputValue.trim();
        setMessages(prev => [...prev, { role: "user", text: userText }]);
        setInputValue("");
        setIsTyping(true);

        // Simulate AI processing time
        setTimeout(() => {
            let response = "";
            const query = userText.toLowerCase();

            if (query === "1" || query.includes("overview") || query.includes("overall")) {
                response = "**Overall Performance Summary**\n\nTotal Sales are strong at **$2.3M** with a profit of **$286k**. The overall Profit Ratio stands at **12.5%**, indicating healthy business operations. However, recent trends show a slight dip in furniture margins.";
            } else if (query === "2" || query.includes("region") || query.includes("geo")) {
                response = "**Regional & Geographic Insights**\n\nThe **West** region is the top performer, contributing **32%** of total profits. \n\n⚠️ **Central Region** is lagging with the lowest profit ratio (8%), largely driven by heavy discounting in Texas and Illinois.";
            } else if (query === "3" || query.includes("segment") || query.includes("category")) {
                response = "**Segment & Category Analysis**\n\n**Technology** is the standout category, boasting high sales and margins across all segments. \n\n**Consumer** segment drives the most volume, but **Home Office** has the best profit efficiency per order.";
            } else if (query === "4" || query.includes("profit") || query.includes("risk")) {
                response = "**Profitability & Risk Insights**\n\n📉 **Tables** in the Furniture category are operating at a **loss (-5%)**. \n\nWe also see negative profitability in **Ohio, Pennsylvania, and Texas**. Suggest reviewing discount strategies in these markets immediately.";
            } else if (query === "5" || query.includes("action") || query.includes("recommend")) {
                response = "**Actionable Business Recommendations**\n\n1. **Stop discounting Tables** immediately to stop the bleeding.\n2. **Replicate West Region sales playbooks** in the East.\n3. **Focus marketing spend** on high-margin Technology products for the Corporate segment.";
            } else {
                response = "Please select a valid option by typing a number between 1 and 5.";
            }

            setMessages(prev => [...prev, { role: "agent", text: response }]);
            setIsTyping(false);
        }, 1000);
    };

    useEffect(() => {
        if (contextData && contextData.data && contextData.data.length > 0) {
            // Simulate AI analysis
            setIsTyping(true);

            // Extract some meaningful data from the marks
            const mark = contextData.data[0];
            const pairs = mark.data.map((d: any) => `${d._fieldName}: ${d.formattedValue}`).join(", ");

            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    { role: "user", text: "Analyze selection..." },
                    { role: "agent", text: `I noticed you selected a data point with ${pairs}. \n\nBased on historical trends, this region is outperforming the average by 12%. Would you like a fast forecast?` },
                ]);
                setIsTyping(false);
            }, 1500);
        }
    }, [contextData]);

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="pointer-events-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 shadow-2xl rounded-2xl w-80 md:w-96 overflow-hidden flex flex-col max-h-[600px]"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-white">
                                <Sparkles size={18} />
                                <span className="font-semibold">Insight Agent</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                                <X size={18} />
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-zinc-900/50 min-h-[300px]">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.role === "agent" ? "justify-start" : "justify-end"}`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl p-3 text-sm ${msg.role === "agent"
                                            ? "bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-800 dark:text-gray-200"
                                            : "bg-blue-600 text-white"
                                            }`}
                                    >
                                        {msg.text.split("\n").map((line, i) => (
                                            <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl p-3 flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75" />
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 border-t border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSendMessage();
                                }}
                                className="relative"
                            >
                                <input
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Type 1-5 for swift analysis..."
                                    className="w-full bg-gray-100 dark:bg-zinc-800 text-sm rounded-full py-3 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-100"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 rounded-full text-white transition-colors"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </form>
                            <p className="text-[10px] text-center text-gray-400 mt-2">
                                Try: 1. Overview, 2. Regions, 3. Segments, 4. Risks, 5. Actions
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => setIsOpen(true)}
                    className="pointer-events-auto mt-4 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-colors flex items-center justify-center"
                >
                    <Sparkles size={24} />
                </motion.button>
            )}
        </div>
    );
}
