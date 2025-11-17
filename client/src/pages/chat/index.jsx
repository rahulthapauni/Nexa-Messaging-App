import EmptyState from "@/components/empty-state";

const Chat = () => {
  return (
    //   only show for lg divices
    <div className="hidden lg:block h-svh">
      <EmptyState />
    </div>
  );
};

export default Chat;
