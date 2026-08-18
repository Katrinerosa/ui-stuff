"use client";

import { ThemeContext, type Theme } from "@/app/components/contexts/dims-context";
import { useContext } from "react";

export default function ThemeChanger() {
	const { setTheme } = useContext(ThemeContext);

	return (
		<select onChange={event => setTheme(event.target.value as Theme)}>
			<option value="default">Default</option>
			<option value="primary">Primary</option>
			<option value="success">Success</option>
			<option value="warning">Warning</option>
			<option value="danger">Danger</option>
		</select>
	);
}