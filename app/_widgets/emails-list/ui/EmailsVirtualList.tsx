import type { Email } from "@entities/email";
import { EmailRow } from "@entities/email/ui";

type Props = {
	emails: Email[];
}

export const EmailsVirtualList: React.FC<Props> = ({ emails: emailsList }) => {

	return (
		<div className="flex flex-col gap-2">
			{emailsList.map((email) => <EmailRow key={email.id} email={email} />)}
		</div>
	)
};
