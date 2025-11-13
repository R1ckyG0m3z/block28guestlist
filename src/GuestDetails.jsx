import { APIGuest } from "./guests";
import { useState, useEffect } from "react";
import "./GuestDetails.css";

export default function GuestDetails({ guestId, setGuestId }) {
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const data = await APIGuest(guestId);
        if (!mounted) return;
        setGuest(data);
      } catch (err) {
        console.error(err);
        if (!mounted) return;
        setError("Failed to load guest.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [guestId]);

  if (loading) return <p>Loading guest…</p>;
  if (error)
    return (
      <div>
        <p>{error}</p>
        <button type="button" onClick={() => setGuestId(null)}>
          Back
        </button>
      </div>
    );

  const avatar = guest.avatar;

  return (
    <article>
      <header className="guest-header">
        <img src={avatar} alt={`${guest.name} avatar`} />
        <div>
          <h1 className="guest-name">{guest.name}</h1>
          <div className="guest-job">{guest.job}</div>
        </div>
      </header>

      <address>
        <a href={`mailto:${guest.email}`}>{guest.email}</a>
        <br />
        <a href={`tel:${guest.phone}`}>{guest.phone}</a>
      </address>

      <p>{guest.bio}</p>

      <div>
        <button type="button" onClick={() => setGuestId(null)}>
          Back
        </button>
        <a
          href={`mailto:${guest.email}?subject=Hello ${encodeURIComponent(
            guest.name
          )}`}
        >
          Contact
        </a>
      </div>
    </article>
  );
}
