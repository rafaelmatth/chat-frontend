interface Props {
	messages: string[];
}

export default function MessageList({ messages }: Props) {
	return (
		<div className="flex flex-col gap-2 p-2 overflow-y-auto h-80 border rounded">
			{messages.map((msg, idx) => (
				<div key={idx} className="p-2 bg-gray-200 rounded">
					{msg}
				</div>
			))}
		</div>
	);
}
