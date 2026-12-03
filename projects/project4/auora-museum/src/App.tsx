import { useEffect, useState } from "react";

const A = "/assets/";

const routes: Record<string, string> = {
  Exhibitions: "/exhibitions",
  Events: "/events",
  Visit: "/visit",
};

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

function Link({
  to,
  children,
  className = "",
}: {
  to?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={to || "#"}
      onClick={(event) => {
        if (!to) return;
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="logo-link" aria-label="Aurora Art Museum home">
      <img
        className="logo logo-wordmark"
        src={`${A}${light ? "d468c.svg" : "331cb.svg"}`}
        alt="Aurora Art Museum"
      />
      <img
        className="logo-submark"
        src={`${A}${light ? "b1332.svg" : "8c1a1.svg"}`}
        alt=""
      />
    </Link>
  );
}

function Header({
  title,
  home = false,
}: {
  title?: string;
  home?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`site-header ${home ? "home-header" : ""}`}>
      <div className="header-shade" />
      <div className="nav-wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {["Exhibitions", "Events", "Collections", "Learn", "Join & Give", "About"].map(
            (item) => (
              <Link key={item} to={routes[item]}>
                {item}
              </Link>
            ),
          )}
        </nav>
        <Link to="/visit" className="button gold nav-visit">
          Visit
        </Link>
        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {["Exhibitions", "Events", "Collections", "Learn", "Join & Give", "About"].map(
            (item) => (
              <Link key={item} to={routes[item]}>
                {item}
              </Link>
            ),
          )}
          <Link to="/visit">Visit</Link>
        </nav>
      )}
      {title && <h1 className="page-title">{title}</h1>}
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-left">
        <Logo light />
        <p>
          Aurora Art Museum
          <br />
          123 Main Street, Harrisburg,
          <br />
          Pa 17110
        </p>
        <div className="socials" aria-label="Social media links">
          <img src={`${A}58f1e.svg`} alt="Instagram" />
          <img src={`${A}05dce.svg`} alt="Facebook" />
        </div>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">
        <Link to="/visit" className="button pale">
          Visit
        </Link>
        <Link>About</Link>
        <Link>Join &amp; Give</Link>
        <Link>Learn</Link>
        <Link>Collections</Link>
        <Link to="/events">Events</Link>
        <Link to="/exhibitions">Exhibitions</Link>
      </nav>
    </footer>
  );
}

const exhibitionCards = [
  {
    title: "Light & Shadow: New Dimensions in Contemporary Art",
    image: "d3cec.png",
    detail: "Through December 17th",
    to: "/exhibitions/light-and-shadow",
  },
  {
    title: "Local Visions: Artists of Our City",
    image: "51bb5.png",
    detail: "Through January 11th",
  },
  {
    title: "The Digital Canvas",
    image: "80a10.png",
    detail: "Opening December 1st",
  },
  {
    title: "Threads of Memory",
    image: "70c02.png",
    detail: "Opening October 12th",
  },
  { title: "Echoes of Nature", image: "f780d.png" },
  { title: "Global Perspectives: Women in Art", image: "2ec4b.png" },
];

function ArtCard({
  card,
  large = false,
}: {
  card: (typeof exhibitionCards)[number];
  large?: boolean;
}) {
  return (
    <Link to={card.to} className={`art-card ${large ? "large" : ""}`}>
      <img src={`${A}${card.image}`} alt="" />
      <h3>{card.title}</h3>
      {card.detail && <p>{card.detail}</p>}
    </Link>
  );
}

function InfoGrid() {
  return (
    <div className="info-grid">
      <div>
        <strong>General Admission:</strong> $12
        <br />
        Students &amp; Seniors: $8
        <br />
        Children under 12: Free
        <br />
        Members: Free
      </div>
      <div>
        <strong>In the Capitol</strong>
        <br />
        Aurora Art Museum 123 Main Street, Harrisburg, Pa 17110
      </div>
      <div>
        <strong>Hours</strong>
        <br />
        Tue – Fri: 10am – 6pm
        <br />
        Sat: 10am – 8pm
        <br />
        Sun: 12pm – 5pm
      </div>
      <div>
        <strong>Accessible Parking</strong>
        <br />
        Free parking behind museum at Calder &amp; James St. Street parking also
        available (standard rates apply).
      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <Header home />
      <main className="home-main">
        <section className="home-intro shell">
          <div className="home-actions">
            <h1>More than a gallery—it’s a gathering place.</h1>
            <div>
              <Link to="/visit" className="button gold">
                Visit
              </Link>
              <Link to="/visit" className="button outline">
                Plan Your Visit
              </Link>
            </div>
          </div>
          <InfoGrid />
        </section>
        <section className="home-section shell">
          <div className="section-heading">
            <h2>Now On View</h2>
            <Link to="/exhibitions">View All <img src={`${A}93a5d.svg`} alt="" /></Link>
          </div>
          <div className="card-grid two">
            <ArtCard card={exhibitionCards[0]} />
            <ArtCard card={exhibitionCards[1]} />
          </div>
        </section>
        <section className="home-section shell">
          <div className="section-heading">
            <h2>Upcoming</h2>
            <Link to="/exhibitions">View All <img src={`${A}93a5d.svg`} alt="" /></Link>
          </div>
          <div className="card-grid two">
            <ArtCard card={exhibitionCards[3]} />
            <ArtCard card={exhibitionCards[2]} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Visit() {
  return (
    <>
      <Header title="VISIT" />
      <main>
        <section className="visit-info shell">
          <p className="breadcrumb">Home &gt; Visit</p>
          <div className="visit-columns">
            <div>
              <h2>HOURS</h2>
              <p>Tue – Fri: 10am – 6pm<br />Sat: 10am – 8pm<br />Sun: 12pm – 5pm</p>
            </div>
            <div>
              <h2>ADMISSION</h2>
              <p><strong>General Admission:</strong> $12<br /><strong>Students &amp; Seniors:</strong> $8<br /><strong>Children under 12:</strong> Free<br /><strong>Members:</strong> Free</p>
            </div>
            <div>
              <h2>PARKING</h2>
              <p>Free parking lot behind the museum at Calder &amp; James Streets. Street parking also available (standard parking rates apply).</p>
            </div>
          </div>
        </section>
        <section className="first-visit">
          <div className="shell">
            <h2>FIRST VISIT?</h2>
            <div>
              <p>Here are some helpful rules to follow when visiting a museum to help ensure that the artwork and exhibits will be there for future visitors!</p>
              <ul>
                <li>Look, don’t touch!</li>
                <li>Use indoor voices</li>
                <li>Walk—don’t run—in the museum.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Exhibitions() {
  return (
    <>
      <Header title="EXHIBITIONS" />
      <main className="listing shell">
        <p className="breadcrumb">Home &gt; Exhibitions</p>
        <h2>Now On View</h2>
        <div className="listing-stack">
          {exhibitionCards.slice(0, 2).map((card) => <ArtCard key={card.title} card={card} large />)}
        </div>
        <h2>Upcoming</h2>
        <div className="listing-stack">
          {exhibitionCards.slice(2, 4).map((card) => <ArtCard key={card.title} card={card} large />)}
        </div>
        <h2>Past</h2>
        <div className="listing-stack">
          {exhibitionCards.slice(4).map((card) => <ArtCard key={card.title} card={card} large />)}
        </div>
      </main>
      <Footer />
    </>
  );
}

const events = [
  { title: "First Friday", image: "e4878.png", when: "Upcoming This Friday", copy: "Late-night gallery hours, live performances, and food trucks" },
  { title: "Artist Talks", image: "a6bda.png", when: "Upcoming Next Saturday", copy: "Meet the creators behind the work, every second Saturday." },
  { title: "Family Sundays", image: "51bb5.png", when: "Upcoming This Sunday", copy: "Interactive workshops designed for children and parents alike." },
  { title: "Film Nights", image: "7c053.png", when: "Upcoming This Weekend", copy: "Screenings of art documentaries and experimental films." },
];

function Events() {
  return (
    <>
      <Header title="EVENTS" />
      <main className="events shell">
        <p className="breadcrumb">Home &gt; Events</p>
        {events.map((event) => (
          <article className="event-row" key={event.title}>
            <img src={`${A}${event.image}`} alt="" />
            <div>
              <h2>{event.title}</h2>
              <p className="muted">{event.when}</p>
              <p>{event.copy}</p>
            </div>
          </article>
        ))}
      </main>
      <Footer />
    </>
  );
}

function ExhibitionDetail() {
  return (
    <>
      <Header title="EXHIBITIONS" />
      <main className="detail shell">
        <p className="breadcrumb">Home &gt; Exhibitions &gt; Light &amp; Shadow</p>
        <div className="detail-grid">
          <img src={`${A}d3cec.png`} alt="Charcoal drawing of vessels" />
          <div>
            <h1>Light &amp; Shadow:<br />New Dimensions in Contemporary Art</h1>
            <p className="muted">Now Through December 17, 2027</p>
            <div className="detail-copy">
              <p>Lorem ipsum copy for exhibit. Lorem ipsum copy for exhibit Lorem ipsum copy for exhibit. Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.</p>
              <p>Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.</p>
              <p>Lorem ipsum copy for exhibit.Lorem ipsum copy for exhibit.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  if (path === "/visit") return <Visit />;
  if (path === "/exhibitions") return <Exhibitions />;
  if (path === "/exhibitions/light-and-shadow") return <ExhibitionDetail />;
  if (path === "/events") return <Events />;
  return <Home />;
}
