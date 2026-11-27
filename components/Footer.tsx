import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="tt-footer">
      <div className="tt-wrap">
        <div className="tt-footer-grid">
          <div>
            <Logo />
            <p>
              Custom software, websites, and mobile apps built around how a business actually works.
            </p>
          </div>

          <div>
            <h4>Navigate</h4>
            <a href="#services">Services</a>
            <a href="#why">Why TerTech</a>
            <a href="#projects">Work</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Start a project</a>
          </div>

          <div>
            <h4>Build</h4>
            <a href="#services">Business websites</a>
            <a href="#services">Mobile apps</a>
            <a href="#services">Custom software</a>
            <a href="#services">AI automation</a>
          </div>
        </div>

        <div className="tt-copy">© 2026 TerTech · Software Solutions</div>
      </div>
    </footer>
  );
}
