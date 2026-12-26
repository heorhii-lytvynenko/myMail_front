import { useEffect, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { Email } from "@entities/email";
import { EmailRow } from "@entities/email/ui";

type Props = {
	emails: Email[];
	canLoadMore: boolean;
	onLoadMore: () => void;
	children?: React.ReactNode;
}

export const EmailsVirtualList: React.FC<Props> = ({ emails, canLoadMore, onLoadMore, children }) => {
	const scrollRef = useRef<HTMLDivElement | null>(null)

	const virtualizer = useVirtualizer({
		count: emails.length,
		getScrollElement: () => scrollRef.current,
		getItemKey: (index) => emails[index].id,
		estimateSize: () => 72,
		gap: 8,
		overscan: 5
	})

	const rows = virtualizer.getVirtualItems()

	const isNearEnd = rows.at(-1)?.index === emails.length - 1

	useEffect(() => {
		if (isNearEnd && canLoadMore) onLoadMore()
	}, [isNearEnd, canLoadMore, onLoadMore])

	return (
		<div ref={scrollRef} className="h-[70dvh] overflow-y-auto scrollbar-blackAlpha10">
			<div className="relative" style={{ height: virtualizer.getTotalSize() }}>
				{rows.map((row) => (
					<div
						key={row.key}
						ref={virtualizer.measureElement}
						data-index={row.index}
						className="absolute top-0 left-0 w-full"
						style={{ transform: `translateY(${row.start}px)` }}
					>
						<EmailRow email={emails[row.index]} />
					</div>
				))}
			</div>

			{children}
		</div>
	)
};
