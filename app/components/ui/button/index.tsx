import { ThemeContext } from "@/app/components/contexts/dims-context";
import { useContext } from "react";

type ButtonProps = {
	variant?: "default" | "primary" | "success" | "warning" | "danger";
	size?: "sm" | "md" | "lg";
	children: React.ReactNode;
};

const sizeStyling = {
	sm: "w-[120px] h-[40px]",
	md: "md:w-[150px] md:h-[50px]",
	lg: "lg:w-[180px] lg:h-[60px]"
};

const variantStyling = {
	"default": "border",
	"primary": "bg-blue-400",
	"danger": "bg-red-500",
	"success": "bg-green-500",
	"warning": "bg-yellow-700"
}


export default function Button({ variant = "default", size = "md", children }: ButtonProps) {
	const defaultStyling = `active:brightness-[90%]`;
	const { theme } = useContext(ThemeContext);
	const appliedVariant = variant === "default" ? theme : variant;

	return (
		<button className={`${defaultStyling} ${sizeStyling[size]} ${variantStyling[appliedVariant]}`}>
			{children}
		</button>
	);
}
