import mongoose from "mongoose";

const conversationCommentSchema = new mongoose.Schema(
  {
    conversationSlug: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1500,
    },
    approved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("ConversationComment", conversationCommentSchema);
