  export type ChatLog ={
    time: string;
    message: string;
  };
  export const chats: ChatLog[];
  export function log(chats: ChatLog[]);

