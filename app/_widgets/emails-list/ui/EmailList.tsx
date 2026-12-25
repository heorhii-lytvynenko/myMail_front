'use client'

import { useEmailsList } from "../lib/useEmailsList"
import { EmailsVirtualList } from "./EmailsVirtualList"

export const EmailList = () => {
	const { emails } = useEmailsList();

	return (
		<div>
			<EmailsVirtualList emails={emails}>

			</EmailsVirtualList>
		</div>
	)
}