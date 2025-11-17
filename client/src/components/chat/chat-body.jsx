import { useChat } from "@/hooks/use-chat";
import { useSocket } from "@/hooks/use-socket";
import { useEffect, useRef } from "react";
import ChatBodyMessage from "./chat-body-message";

const ChatBody = ({ chatId, messages, onReply }) => {
  const { socket } = useSocket();
  const { addNewMessage } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;
    if (!socket) return;

    const handleNewMessage = (msg) => addNewMessage(chatId, msg);

    socket.on("message:new", handleNewMessage);

    return () => {
      socket.off("message:new", handleNewMessage);
    };
  }, [socket, chatId, addNewMessage]);

  useEffect(() => {
    if (!messages.length) return;

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-hidden">
      <div className="h-auto max-h-screen overflow-y-auto">
        <div className="w-full max-w-6xl mx-auto flex flex-col px-3 py-2">
          {messages?.map((message) => (
            <ChatBodyMessage key={message._id} message={message} onReply={onReply} />
          ))}
          <br />
          <br />
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};

export default ChatBody;
