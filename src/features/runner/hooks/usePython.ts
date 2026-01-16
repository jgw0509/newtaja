import { useEffect, useRef, useState } from 'react';

declare global {
    interface Window {
        loadPyodide: any;
    }
}

export const usePython = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [output, setOutput] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const pyodideRef = useRef<any>(null);

    useEffect(() => {
        const load = async () => {
            if (pyodideRef.current) return;

            try {
                if (!window.loadPyodide) {
                    const script = document.createElement('script');
                    script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
                    script.async = true;
                    document.body.appendChild(script);
                    await new Promise((resolve) => {
                        script.onload = resolve;
                    });
                }

                pyodideRef.current = await window.loadPyodide({
                    stdout: (text: string) => {
                        setOutput((prev) => [...prev, text]);
                    },
                    stderr: (text: string) => {
                        setError((prev) => (prev ? prev + '\n' + text : text));
                    },
                    stdin: () => window.prompt() // Enable input() via browser prompt
                });

                setIsLoading(false);
            } catch (err) {
                console.error("Failed to load Pyodide", err);
                setError("Failed to load Python engine.");
                setIsLoading(false);
            }
        };
        load();
    }, []);

    const runCode = async (code: string) => {
        if (!pyodideRef.current) return;
        setIsRunning(true);
        setError(null);
        setOutput([]);
        try {
            await pyodideRef.current.runPythonAsync(code);
        } catch (err: any) {
            setError(err.toString());
        } finally {
            setIsRunning(false);
        }
    };

    return { runCode, output, error, isRunning, isLoading };
};
