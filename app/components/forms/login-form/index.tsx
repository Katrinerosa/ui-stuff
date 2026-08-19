"use client";

import Button from "@/app/components/ui/button";
import Input from "@/app/components/ui/input";
import { useToast } from "@/app/components/contexts/toast-context";

export default function LoginForm() {
	const { showToast } = useToast();

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		showToast("Login sendt");
	}

	return (
		<form onSubmit={handleSubmit}>
			<Input
				name="dims"
				type="text"
				className="border border-red-500"
			/>
			<Button>Klik her!</Button>
		</form>
	);
}