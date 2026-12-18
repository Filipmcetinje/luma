import { Link } from "react-router-dom";
import "./Conversations.css";

function ConversationDetail() {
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
      </article>
    </main>
  );
}

export default ConversationDetail;
