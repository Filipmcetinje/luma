import { useState } from "react";

import { Link } from "react-router-dom";
import "./Conversations.css";

function ConversationDetail() {
  const [preview, setPreview] = useState(null);

  function handleCommentSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const message = formData.get("message").trim();

    if (!name || !message) return;

    setPreview({ name, message });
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

          <button type="submit">Preview comment</button>

          {preview && (
            <div role="status">
              <strong>{preview.name}</strong>
              <p>{preview.message}</p>
            </div>
          )}
        </form>
      </article>
    </main>
  );
}

export default ConversationDetail;
