import mongoose, { Schema } from "mongoose";
const messageSchema = new Schema({
  chatId: {
    type: Schema.Types.ObjectId,
    ref: "Chat",
    required: true
  },
  content: {
    type: String
  },
  image: {
    type: String
  },
  sender: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  replyTo: {
    type: Schema.Types.ObjectId,
    ref: "Message",
    default: null
  }
}, {
  timestamps: true
});
const MessageModel = mongoose.model("Message", messageSchema);
export default MessageModel;