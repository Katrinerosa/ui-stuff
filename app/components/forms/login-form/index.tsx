"use client";

import Button from "@/app/components/ui/button";
import Input from "@/app/components/ui/input";

export default function LoginForm() {
	return (
		<form action="">
			<Input
				name="dims"
				type="text"
				className="border border-red-500"
			/>
			<Button>Klik her!</Button>
		</form>
	);
}