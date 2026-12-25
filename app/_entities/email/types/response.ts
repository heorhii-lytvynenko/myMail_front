import { PaginatedResponse } from "@shared/types";
import { Email } from "./model";

export type GetEmailListResponse = PaginatedResponse<Email>
export type GetEmailResponse = Email