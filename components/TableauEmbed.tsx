"use client";

import React, { useEffect, useRef, useState } from "react";
import type { TableauViz } from "@tableau/embedding-api";

interface TableauEmbedProps {
    src: string;
    width?: string;
    height?: string;
    onMarkSelection?: (marks: any[]) => void;
}

export default function TableauEmbed({
    src,
    width = "100%",
    height = "800px",
    onMarkSelection,
}: TableauEmbedProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const vizRef = useRef<TableauViz | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        // 1. Load the Tableau Embedding API v3 script dynamically
        const loadScript = async () => {
            if (document.querySelector("script[id='tableau-embedding-api']")) {
                return; // Already loaded
            }

            return new Promise<void>((resolve, reject) => {
                const script = document.createElement("script");
                script.src = "https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js";
                script.id = "tableau-embedding-api";
                script.type = "module"; // V3 often works best as module, but standard script works too
                script.async = true;
                script.onload = () => resolve();
                script.onerror = (e) => reject(e);
                document.head.appendChild(script);
            });
        };

        const initViz = async () => {
            try {
                await loadScript();
                if (!isMounted || !containerRef.current) return;

                // 2. Create the web component
                // We do not import the class from the npm package to avoid version conflicts.
                // The script registers the <tableau-viz> custom element.
                const viz = document.createElement("tableau-viz") as unknown as TableauViz;

                // 3. Configure properties
                viz.src = src;
                viz.width = width;
                viz.height = height;
                viz.hideTabs = true;

                // Toolbar can be a string in the web component usage
                // @ts-ignore
                viz.toolbar = "hidden";

                // 4. Handle Events using standard addEventListener
                // Use string literals for event names to avoid dependency on global objects or mismatched enums
                viz.addEventListener("firstinteractive", (e: any) => {
                    if (isMounted) setIsLoading(false);
                });

                if (onMarkSelection) {
                    viz.addEventListener("markselectionchanged", async (e: any) => {
                        // The event detail contains the functionality to get marks
                        if (e.detail && e.detail.getMarksAsync) {
                            const marks = await e.detail.getMarksAsync();
                            onMarkSelection(marks);
                        }
                    });
                }

                // 5. Append to DOM
                containerRef.current.appendChild(viz);
                vizRef.current = viz;

            } catch (err) {
                console.error("Tableau Initialization Error:", err);
                if (isMounted) setIsLoading(false);
            }
        };

        initViz();

        // 6. Cleanup
        return () => {
            isMounted = false;
            const viz = vizRef.current;
            if (viz) {
                // Safe removal: check if it's still in the DOM or just call remove() implementation
                viz.remove();
                vizRef.current = null;
            }
        };
    }, [src, width, height, onMarkSelection]);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full"
        >
            <style jsx global>{`
                tableau-viz {
                    width: 100% !important;
                    height: 100% !important;
                    min-height: 100%;
                    min-width: 100%;
                    display: block;
                }
            `}</style>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-900 z-50">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            )}
        </div>
    );
}
