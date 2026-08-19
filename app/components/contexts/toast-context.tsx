"use client";

import {
	createContext,
	useContext,
	useState,
	type ReactNode,
} from "react";
import Toast from "@/app/components/ui/toast";

type ToastContextValue = {
	message: string | null;
	showToast: (message: string) => void;
	hideToast: () => void;
};

const ToastContext = createContext<ToastContextValue>({
	message: null,
	showToast: () => undefined,
	hideToast: () => undefined,
});

export function ToastProvider({ children }: { children: ReactNode }) {
	const [message, setMessage] = useState<string | null>(null);

	function showToast(newMessage: string) {
		setMessage(newMessage);

		const audioContext = new AudioContext();
		const oscillator = audioContext.createOscillator();
		const gain = audioContext.createGain();

		oscillator.frequency.value = 660;
		gain.gain.setValueAtTime(0.08, audioContext.currentTime);
		gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
		oscillator.connect(gain);
		gain.connect(audioContext.destination);
		oscillator.start();
		oscillator.stop(audioContext.currentTime + 0.2);
	}

	function hideToast() {
		setMessage(null);
	}

	return (
		<ToastContext.Provider value={{ message, showToast, hideToast }}>
			{children}
			{message && <Toast message={message} onClose={hideToast} />}
		</ToastContext.Provider>
	);
}

export function useToast() {
	return useContext(ToastContext);
}
