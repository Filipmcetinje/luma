import ConversationComment from "../models/conversationComment.js";

export async function createConversationComment(req, res, next) {
  try {
    if (req.params.slug !== "a-place-you-keep-returning-to") {
      return res.status(404).json({ message: "Conversation not found." });
    }

    const { name, message } = req.body ?? {};

    if (typeof name !== "string" || typeof message !== "string") {
      return res.status(400).json({
        message: "Enter a display name and a comment.",
      });
    }

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (
      !cleanName ||
      !cleanMessage ||
      cleanName.length > 60 ||
      cleanMessage.length > 1500
    ) {
      return res.status(400).json({
        message:
          "Use 1–60 characters for your name and 1–1500 for your comment.",
      });
    }

    await ConversationComment.create({
      conversationSlug: req.params.slug,
      name: cleanName,
      message: cleanMessage,
      approved: true,
    });

    return res.status(201).json({
      message: "Your comment was published.",
    });
  } catch (error) {
    return next(error);
  }
}

export async function getConversationComments(req, res, next) {
  try {
    const { slug } = req.params;

    if (slug !== "a-place-you-keep-returning-to") {
      return res.status(404).json({ message: "Conversation not found." });
    }

    const comments = await ConversationComment.find({
      conversationSlug: slug,
      approved: true,
    })
      .select("name message createdAt")
      .sort({ createdAt: 1 })
      .lean();

    return res.json(comments);
  } catch (error) {
    return next(error);
  }
}

export async function hideConversationComment(req, res, next) {
  const { commentId } = req.params;

  if (!/^[a-f0-9]{24}$/i.test(commentId)) {
    return res.status(400).json({ message: "Invalid comment ID." });
  }

  try {
    const result = await ConversationComment.updateOne(
      { _id: commentId },
      { $set: { approved: false } },
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Comment not found." });
    }

    return res.json({ message: "Comment hidden." });
  } catch (error) {
    return next(error);
  }
}
