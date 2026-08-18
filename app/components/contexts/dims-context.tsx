"use client";

import { createContext, useState } from "react";

export type Theme = "default" | "primary" | "success" | "warning" | "danger";

type ThemeContextValue = {
	theme: Theme;
	setTheme: React.Dispatch<React.SetStateAction<Theme>>;
};

export const ThemeContext = createContext<ThemeContextValue>({
	theme: "default",
	setTheme: () => undefined,
});

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setTheme] = useState<Theme>("danger");

	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}