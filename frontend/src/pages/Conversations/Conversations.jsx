import { Link } from "react-router-dom";
import "./Conversations.css";

function Conversations() {
  return (
    <main className="conversations">
      <Link className="conversations__back" to="/">
        ← Back to Home
      </Link>

      <div className="conversations__layout">
        <div className="conversations__copy">
          <h1 className="conversations__title">Luma Conversations</h1>

          <p className="conversations__intro">
            I share a thought from my own life and leave room for you to take it
            somewhere I hadn’t thought of.
          </p>
        </div>

        <figure className="conversations__figure">
          <img
            className="conversations__image"
            src="https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/abstract.jpg"
            alt="Abstract painting by Filip Milosevic"
          />
          <figcaption className="conversations__caption">
            Abstract · Filip Milosevic
          </figcaption>
        </figure>
      </div>

      <article className="conversations__article">
        <h2>A place you keep returning to</h2>
        <p>What draws you back to a familiar place?</p>

        <Link
          className="conversations__back"
          to="/conversations/a-place-you-keep-returning-to"
        >
          Read the conversation →
        </Link>
      </article>
    </main>
  );
}

export default Conversations;
