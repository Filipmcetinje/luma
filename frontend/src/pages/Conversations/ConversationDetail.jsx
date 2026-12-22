import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import "./Conversations.css";

const apiUrl =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:3001" : "");

const commentsUrl = apiUrl
  ? `${apiUrl.replace(/\/+$/, "")}/conversations/a-place-you-keep-returning-to/comments`
  : "";

function ConversationDetail({ token, canHideComments }) {
  const [hideFeedback, setHideFeedback] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [comments, setComments] = useState([]);
  const [commentsStatus, setCommentsStatus] = useState("loading");

  const [commentsRefresh, setCommentsRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadComments() {
      try {
        if (!commentsUrl) throw new Error("Comment service unavailable.");

        const response = await fetch(commentsUrl, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Could not load comments.");

        const data = await response.json();
        setComments(data);
        setCommentsStatus("ready");
      } catch {
        if (!controller.signal.aborted) {
          setCommentsStatus("error");
        }
      }
    }

    loadComments();

    return () => controller.abort();
  }, [commentsRefresh]);

  async function handleHideComment(commentId) {
    setHideFeedback("");

    try {
      const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/admin/conversation-comments/${commentId}/hide`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Couldn’t hide the comment.");
      }

      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );
      setCommentsRefresh((current) => current + 1);
      setHideFeedback("Comment hidden.");
    } catch (error) {
      setHideFeedback(error.message || "Couldn’t hide the comment.");
    }
  }

  async function handleCommentSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message) {
      setFeedback("Enter a display name and a comment.");
      return;
    }

    setIsSending(true);
    setFeedback("");

    try {
      if (!commentsUrl) {
        throw new Error("The comment service is unavailable.");
      }

      const response = await fetch(commentsUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Your comment could not be sent.");
      }

      form.reset();
      setFeedback(result.message);
      setCommentsRefresh((current) => current + 1);
    } catch (error) {
      setFeedback(
        error instanceof TypeError
          ? "Couldn’t reach the comment service. Please try again."
          : error.message,
      );
    } finally {
      setIsSending(false);
    }
  }
  return (
    <main className="conversations">
      <Link className="conversations__back" to="/conversations">
        ← All conversations
      </Link>

      <article className="conversations__article">
        <h1 className="conversations__title">A place you keep returning to</h1>

        <p className="conversations__byline">Filip Milosevic</p>

        <img
          className="conversations__image"
          src="https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/lovcen-national-park.jpg"
          alt="Landscape in Lovćen National Park"
        />

        <p>
          If I have time around Lovćen, I like to get away from the places where
          people gather. Later I might go down to the sea. I can spend time in
          both places in one day.
        </p>

        <p>
          <strong>
            Is there a place near you that you keep going back to? What draws
            you there?
          </strong>
        </p>

        <section aria-labelledby="reader-comments-title">
          <h2 id="reader-comments-title">Reader comments</h2>

          {commentsStatus === "loading" && <p>Loading comments…</p>}
          {commentsStatus === "error" && <p>Couldn’t load comments.</p>}
          {commentsStatus === "ready" && comments.length === 0 && (
            <p>No published comments yet.</p>
          )}

          {comments.map((comment) => (
            <div key={comment._id}>
              <strong>{comment.name}</strong>
              <p>{comment.message}</p>
              {canHideComments && token && (
                <button
                  type="button"
                  aria-label={`Hide comment by ${comment.name}`}
                  onClick={() => handleHideComment(comment._id)}
                >
                  Hide
                </button>
              )}
            </div>
          ))}
          {hideFeedback && <p role="status">{hideFeedback}</p>}
        </section>

        <form
          className="conversations__comment-form"
          onSubmit={handleCommentSubmit}
        >
          <h2>Share your experience</h2>

          <label htmlFor="comment-name">Display name</label>
          <input id="comment-name" name="name" maxLength={60} required />

          <label htmlFor="comment-message">Your comment</label>
          <textarea
            id="comment-message"
            name="message"
            rows={5}
            maxLength={1500}
            required
          />

          <button type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Send comment"}
          </button>

          {feedback && <p role="status">{feedback}</p>}
        </form>
      </article>
    </main>
  );
}

export default ConversationDetail;
