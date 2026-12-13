import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  async function handleCopyLink() {
    setError("");
    setCopied(false);

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setError("Unable to copy the link. Please try again.");
    }
  }

  return (
    <div>
      <button
        type="button"
        className="btn secondary-btn d-inline-flex align-items-center gap-2"
        onClick={handleCopyLink}
      >
        <i
          className={copied ? "bi bi-check-lg" : "bi bi-link-45deg"}
          aria-hidden="true"
        />

        {copied ? "Link copied!" : "Copy link"}
      </button>

      <span className="visually-hidden" role="status">
        {copied ? "Project link copied to clipboard." : ""}
      </span>

      {error && (
        <p className="text-danger mt-2 mb-0" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
