export default function Logo() {
  return (
    <a href="/" className="tt-logo" aria-label="TerTech Solutions">
      <svg className="tt-logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="12" fill="#10284f" />
        <rect x="0.8" y="0.8" width="38.4" height="38.4" rx="11.2" fill="none" stroke="#7eafff" strokeWidth="1.4" />
        <path d="M11 13.5h18" stroke="#f4f8ff" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 13.5v13.5" stroke="#8eb6ff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="28.2" cy="26.8" r="2.3" fill="#5b9dff" />
      </svg>
      <span>
        <span className="tt-logo-name">TerTech</span>
        <span className="tt-logo-sub">Solutions</span>
      </span>
    </a>
  );
}
