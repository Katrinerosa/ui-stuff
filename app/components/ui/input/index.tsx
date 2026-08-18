"use client";

import { useState } from "react";

export default function Input({ id, name, type, placeholder, value, className }
	: {
		id?: string,
		name: string,
		type: React.HTMLInputTypeAttribute,
		placeholder?: string,
		value?: string,
		className?: string
	}) {
	const [valueState, setValueState] = useState(value ?? "");

	return (
		<input
			name={name}
			type={type}
			className={`border border-gray-300 rounded-xl ${type === "range" ? "" : "px-4 py-2"} ${className}`}
			id={id}
			placeholder={placeholder}
			value={valueState}
			onChange={event => setValueState(event.target.value)}
		/>
	);
}