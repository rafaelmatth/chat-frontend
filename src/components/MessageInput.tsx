import { useState } from "react";

interface Props {
	onSend: (msg: string) => void;
}

export default function MessageInput({ onSend }: Props) {
	const [message, setMessage] = useState("");

	const handleSend = () => {
		if (message.trim()) {
			onSend(message);
			setMessage("");
		}
	};

	return (
		<div className="flex gap-2 mt-2">
			<input
				type="text"
				placeholder="Type a message..."
				className="flex-1 border p-2 rounded"
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				onKeyDown={(e) => e.key === "Enter" && handleSend()}
			/>
			<button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded">
				Send
			</button>
		</div>
	);
}
