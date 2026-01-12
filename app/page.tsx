"use client";

import { useState } from "react";
import TableauEmbed from "@/components/TableauEmbed";
import AgentInterface from "@/components/AgentInterface";

export default function Home() {
    const [contextData, setContextData] = useState<any>(null);

    // Reliable Tableau Public Dashboard Example (Standard Superstore - Responsive)
    const DASHBOARD_URL = "https://public.tableau.com/views/Superstore_24/Overview";

    return (
        <main className="flex flex-col w-screen h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
            {/* Background - kept simple and absolute */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[100px]" />
            </div>

            {/* Header - Fixed height */}
            <header className="flex-none flex justify-between items-center py-3 px-6 border-b border-gray-200 dark:border-gray-800/50 backdrop-blur-sm bg-white/50 dark:bg-black/50 z-20 w-full h-[60px]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                        I
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">InsightAgent</h1>
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-medium border border-green-500/20">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live Connection
                    </div>
                </div>
            </header>

            {/* Dashboard Container - Takes all remaining space */}
            <div className="flex-1 w-full h-full relative z-10">
                <TableauEmbed
                    src={DASHBOARD_URL}
                    onMarkSelection={(marks) => setContextData({ data: marks })}
                    height="100%"
                    width="100%"
                />
            </div>

            {/* Overlay Agent */}
            <AgentInterface contextData={contextData} />
        </main>
    );
}
