import { z } from "zod";

export const createChatSchema = z.object({
  participantId: z.string().trim().min(1).optional(),
  isGroup: z.boolean().optional(),
  participants: z.array(z.string().trim().min(1)).optional(),
  groupName: z.string().trim().min(1).optional(),
});

export const chatIdSchema = z.object({
  id: z.string().trim().min(1),
});

//participantId is the id of the other user in one to one chat
//participants is the array of user ids in group chat
