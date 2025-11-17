import mongoose, { Schema } from "mongoose";
const chatSchema = new Schema({
  participants: [{
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }],
  lastMessage: {
    type: Schema.Types.ObjectId,
    ref: "Message",
    default: null
  },
  isGroup: {
    type: Boolean,
    default: false
  },
  groupName: {
    type: String
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, {
  timestamps: true
});
const ChatModel = mongoose.model("Chat", chatSchema);
export default ChatModel;