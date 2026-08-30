import { useEffect, useState } from "react";
import "./App.css";
import heroImage from "./assets/hero.png";

type User = {
  id: string;
  email: string;
  displayName: string;
  phone: string;
  status: string;
  roles: string[];
};

type ChargingSession = {
  id: string;
  chargingStationId: string;
  stationName: string;
  stationAddress: string;
  status: "ACTIVE" | "COMPLETED";
  startedAt: string;
  endedAt: string | null;
  energyKwh: number | null;
  cost: number | null;
};

type ChargingStation = {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  status: "AVAILABLE" | "BUSY" | "OFFLINE";
  chargerType: string;
  powerKw: number;
  totalPorts: number;
  availablePorts: number;
};

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [page, setPage] = useState<"home" | "login" | "register">("home");

  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    try {
      const response = await fetch("/api/auth/me", {
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Session check failed:", error);
    } finally {
      setCheckingSession(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
    }
  }

  if (checkingSession) {
    return (
      <div className="loading-screen">
        <div className="loading-logo">
          <span>S</span>
          SUNFUEL
        </div>

        <div className="loading-line" />
      </div>
    );
  }

  if (!user) {
  if (page === "home") {
    return (
      <LandingPage
        onLogin={() => setPage("login")}
        onRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return (
      <RegisterPage
        onBack={() => setPage("home")}
        onLogin={() => setPage("login")}
      />
    );
  }

  return (
    <LoginPage
      onBack={() => setPage("home")}
      onRegister={() => setPage("register")}
    />
  );
}

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
    />
  );
}

/* =========================================================
   PUBLIC WEBSITE
========================================================= */

function LandingPage({
  onLogin,
  onRegister,
}: {
  onLogin: () => void;
  onRegister: () => void;
}) {
  const [showChargerFinder, setShowChargerFinder] = useState(false);

 return (
    <main className="landing-page">
      <section className="landing-hero">
        <img
          src={heroImage}
          alt="SunFuel electric vehicle"
          className="landing-image"
        />

        <div className="landing-overlay" />

        <nav className="landing-nav">
          <div className="landing-brand">
            <div className="landing-brand-mark">S</div>
            <span>SUNFUEL</span>
          </div>

          <div className="landing-nav-links">
            <a href="#charging">CHARGING</a>
            <a href="#advertise">ADVERTISE</a>
            <a href="#ev-friendly">BE EV FRIENDLY</a>
          </div>

          <div className="landing-actions">
            <button
              className="landing-signin"
              onClick={onLogin}
            >
              SIGN IN ↗
            </button>

            <button
              className="landing-start"
              onClick={onRegister}
            >
              GET STARTED →
            </button>
          </div>
        </nav>

        <div className="landing-hero-copy">
          <span className="landing-eyebrow">
            THE FUTURE OF CHARGING
          </span>

          <h1>
            Power
            <br />
            <span>your journey.</span>
          </h1>

          <p>
            A smarter charging network built for
            <br />
            people who believe the future should move.
          </p>

          <button
            className="landing-primary"
            onClick={onLogin}
          >
            START YOUR JOURNEY
            <span>↗</span>
          </button>
        </div>

        <div className="landing-bottom">
          <span>01 / 04</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span>EV CHARGING NETWORK</span>
        </div>
      </section>

      <section
        id="charging"
        className="landing-section landing-dark charging-section"
      >
        <div className="section-number">01</div>

        <div className="section-copy">
          <span>CHARGING NETWORK</span>

          <h2>
            Charge
            <br />
            <em>without limits.</em>
          </h2>

          <p>
            Find reliable charging stations wherever
            the road takes you. SunFuel connects
            drivers with a growing network built for
            the electric future.
          </p>

          <button
            className="section-button"
            onClick={() => setShowChargerFinder(true)}
          >
            FIND A CHARGER ↗
          </button>

          <div className="network-preview" aria-label="SunFuel demo network highlights">
            <span><strong>04</strong> DEMO STATIONS</span>
            <span><strong>120–150 kW</strong> FAST CHARGING</span>
          </div>
        </div>

        <div className="section-visual">
          <img
            src={heroImage}
            alt="Electric vehicle charging"
          />
        </div>
      </section>

      <section
        id="advertise"
        className="landing-split advertise-section"
      >
        <div className="split-image">
          <img
            src={heroImage}
            alt="Electric vehicle"
          />
        </div>

        <div className="split-content">
          <span>02 / ADVERTISE</span>

          <h2>
            Put your
            <br />
            <em>brand in motion.</em>
          </h2>

          <p>
            Make every charging stop a considered brand moment.
            SunFuel puts your message in the path of the electric future.
          </p>

          <div className="split-note">AUDIENCE / MOMENT / MOTION</div>

          <button className="section-button">
            LEARN MORE ↗
          </button>
        </div>
      </section>

      <section
        id="ev-friendly"
        className="landing-section landing-dark partner-section"
      >
        <div className="section-number">03</div>

        <div className="section-copy">
          <span>BE EV FRIENDLY</span>

          <h2>
            Welcome the
            <br />
            <em>electric future.</em>
          </h2>

          <p>
            Create places that drivers choose to return to.
            Energy, hospitality and possibility—designed to move together.
          </p>

          <button className="section-button">
            BECOME EV FRIENDLY ↗
          </button>
        </div>

        <div className="section-visual">
          <img
            src={heroImage}
            alt="Electric vehicle"
          />
        </div>
      </section>

      <section className="network-stats" aria-labelledby="network-stats-title">
        <div className="network-stats-intro">
          <span>NETWORK IN MOTION</span>
          <h2 id="network-stats-title">Built for the<br /><em>road ahead.</em></h2>
          <p>Demo product presentation data for the SunFuel experience.</p>
        </div>

        <div className="network-stats-grid">
          <div><strong>04</strong><span>DEMO STATIONS</span></div>
          <div><strong>120–150 <small>kW</small></strong><span>FAST CHARGING</span></div>
          <div><strong>24/7</strong><span>NETWORK ACCESS</span></div>
          <div><strong>PUNE</strong><span>ACTIVE MARKET</span></div>
        </div>
      </section>

      <section className="landing-final-cta">
        <img src={heroImage} alt="SunFuel electric mobility" />
        <div className="landing-final-overlay" />
        <div className="landing-final-copy">
          <span>THE ROAD STARTS HERE</span>
          <h2>Your next journey<br /><em>starts here.</em></h2>
          <button className="landing-primary" onClick={onRegister}>
            GET STARTED <span>→</span>
          </button>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-brand">
          <div className="landing-brand-mark">S</div>
          <span>SUNFUEL</span>
        </div>

        <nav className="landing-footer-links" aria-label="Footer navigation">
          <a href="#charging">CHARGING</a>
          <a href="#advertise">ADVERTISE</a>
          <a href="#ev-friendly">BE EV FRIENDLY</a>
          <button onClick={onLogin}>SIGN IN</button>
        </nav>

        <div className="landing-footer-meta">
          <span>POWERING THE NEXT JOURNEY</span>
          <span>© 2026 SUNFUEL</span>
        </div>
      </footer>
      {showChargerFinder && (
        <ChargerFinderModal onClose={() => setShowChargerFinder(false)} />
      )}
    </main>
  );
}

function ChargerFinderModal({ onClose }: { onClose: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [stations, setStations] = useState<ChargingStation[]>([]);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [nearestStationId, setNearestStationId] = useState<string | null>(null);
  const [stationDistances, setStationDistances] = useState<Record<string, number>>({});

  async function searchChargers() {
    const query = searchQuery.trim();
    if (!query) {
      setSearchError("Enter a city or area to search.");
      setStations([]);
      return;
    }

    setSearching(true);
    setSearchError("");
    setNearestStationId(null);
    setStationDistances({});
    try {
      const response = await fetch(
        `/api/charging-stations?city=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error("Unable to load charging stations.");

      const data: ChargingStation[] = await response.json();
      setStations(data);
      if (data.length === 0) setSearchError(`No SunFuel chargers found in ${query}.`);
    } catch (error) {
      console.error("Charger search failed:", error);
      setStations([]);
      setSearchError("Unable to find chargers right now. Please try again.");
    } finally {
      setSearching(false);
    }
  }

  function distanceInKilometers(
    latitude: number,
    longitude: number,
    station: ChargingStation
  ) {
    const toRadians = (value: number) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const latitudeDifference = toRadians(station.latitude - latitude);
    const longitudeDifference = toRadians(station.longitude - longitude);
    const a =
      Math.sin(latitudeDifference / 2) ** 2 +
      Math.cos(toRadians(latitude)) *
        Math.cos(toRadians(station.latitude)) *
        Math.sin(longitudeDifference / 2) ** 2;

    return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findNearestCharger() {
    if (!navigator.geolocation) {
      setSearchError("Location is not available in this browser. Search by city instead.");
      return;
    }

    setLocating(true);
    setSearchError("");

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch("/api/charging-stations");
          if (!response.ok) throw new Error("Unable to load charging stations.");

          const data: ChargingStation[] = await response.json();
          const distances = Object.fromEntries(
            data.map((station) => [
              station.id,
              distanceInKilometers(coords.latitude, coords.longitude, station),
            ])
          );
          const nearestFirst = [...data].sort(
            (first, second) =>
              distances[first.id] - distances[second.id]
          );

          setStations(nearestFirst);
          setNearestStationId(nearestFirst[0]?.id ?? null);
          setStationDistances(distances);

          if (nearestFirst.length === 0) {
            setSearchError("No SunFuel chargers are available right now.");
          }
        } catch (error) {
          console.error("Location-based charger search failed:", error);
          setStations([]);
          setNearestStationId(null);
          setStationDistances({});
          setSearchError("Unable to find nearby chargers right now. Please try again.");
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setSearchError("Location access was not available. Search by city instead.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  return (
    <div className="charger-modal-backdrop" onClick={onClose}>
      <div className="charger-modal" onClick={(event) => event.stopPropagation()}>
        <button className="charger-modal-close" onClick={onClose} aria-label="Close charger finder">×</button>
        <span className="charger-modal-eyebrow">SUNFUEL NETWORK</span>
        <h2>Find your<br /><em>next charge.</em></h2>
        <p>Find a SunFuel charging station near you and get back on the road.</p>
        <button
          className="charger-location"
          onClick={findNearestCharger}
          disabled={locating}
        >
          <span>⌖</span>
          {locating ? "LOCATING..." : "USE MY LOCATION"}
          <b>→</b>
        </button>
        <div className="charger-divider"><span />OR<span /></div>
        <input
          className="charger-search"
          type="text"
          placeholder="Enter city, area or destination"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") searchChargers();
          }}
        />
        <button className="charger-search-button" onClick={searchChargers} disabled={searching || locating}>
          {searching ? "SEARCHING..." : "SEARCH CHARGERS →"}
        </button>
        {searchError && <div className="charger-search-error">{searchError}</div>}
        {stations.length > 0 && (
          <section className="charger-results" aria-label="Charging station results">
            <div className="charger-results-count">
              {stations.length} {stations.length === 1 ? "CHARGER" : "CHARGERS"} FOUND
            </div>
            <div className="charger-results-list">
              {stations.map((station) => (
                <article
                  className={`charger-result${station.id === nearestStationId ? " nearest" : ""}`}
                  key={station.id}
                >
                  <div className="charger-result-top">
                    <div className="charger-result-summary">
                      {station.id === nearestStationId && (
                        <span className="charger-result-nearest">NEAREST TO YOU</span>
                      )}
                      <span className="charger-result-type">{station.chargerType}</span>
                      <h3>{station.name}</h3>
                      <p>{station.address}</p>
                      {stationDistances[station.id] !== undefined && (
                        <span className="charger-result-distance">
                          {stationDistances[station.id].toFixed(1)} KM AWAY
                        </span>
                      )}
                    </div>
                    <span className={`charger-result-status ${station.status.toLowerCase()}`}>
                      {station.status}
                    </span>
                  </div>
                  <div className="charger-result-footer">
                    <div className="charger-result-details">
                      <div>
                        <strong>{station.powerKw} kW</strong>
                        <span>POWER</span>
                      </div>
                      <div>
                        <strong>{station.availablePorts} / {station.totalPorts}</strong>
                        <span>PORTS FREE</span>
                      </div>
                    </div>
                    <a
                      className="charger-directions"
                      href={`https://www.google.com/maps/search/?api=1&query=${station.latitude},${station.longitude}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      DIRECTIONS <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        <div className="charger-status"><i />SUNFUEL NETWORK ONLINE</div>
      </div>
    </div>
  );
}

/* =========================================================
   LOGIN
========================================================= */

function LoginPage({
  onBack,
  onRegister,
}: {
  onBack: () => void;
  onRegister: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Invalid email or password");
      }

      window.location.reload();
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function googleLogin() {
    window.location.href = "/oauth2/authorization/google";
  }

  return (
    <main className="auth-page">

      <section className="hero-panel">

        <img
          src={heroImage}
          alt="SunFuel electric vehicle"
          className="hero-image"
        />

        <div className="hero-overlay" />

        <header className="hero-header">

          <div className="brand">
            <div className="brand-mark">S</div>
            <span>SUNFUEL</span>
          </div>

          <span className="network-label">
            EV CHARGING NETWORK
          </span>

        </header>

        <div className="hero-copy">

          <div className="eyebrow">
            <span />
            THE ROAD AHEAD
          </div>

          <h1>
            Charge
            <br />
            <span>forward.</span>
          </h1>

          <p>
            A smarter charging network for people
            <br />
            who believe the future should move.
          </p>

          <div className="charging-status">
            <i />
            POWERING THE NEXT JOURNEY
          </div>

        </div>

      </section>


      <section className="login-panel">
        <button
          className="login-back"
          onClick={onBack}
        >
          ← BACK TO SUNFUEL
        </button>

      <div className="login-inner">

          <div className="login-topline">
            <span>WELCOME BACK</span>
            <span>01</span>
          </div>

          <div className="login-heading">
            <h2>
              Welcome
              <br />
              back.
            </h2>

            <p>
              Sign in to access your SunFuel account.
            </p>
          </div>

          <button
            className="google-button"
            onClick={googleLogin}
          >
            <strong>G</strong>
            <span>Continue with Google</span>
            <b>↗</b>
          </button>

          <div className="divider">
            <span />
            <small>OR CONTINUE WITH EMAIL</small>
            <span />
          </div>

          <form onSubmit={handleLogin}>

            <label className="input-label">
              EMAIL ADDRESS

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />
            </label>

            <label className="input-label">
              <span className="password-label">
                PASSWORD

                <button
                  type="button"
                  onClick={() =>
                    setError(
                      "Password recovery will be available soon."
                    )
                  }
                >
                  Forgot?
                </button>
              </span>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
              />
            </label>

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            <button
              className="login-button"
              disabled={loading}
            >
              <span>
                {loading ? "SIGNING IN..." : "SIGN IN"}
              </span>

              <b>→</b>
            </button>

          </form>

          <div className="create-account">
            Don't have an account?

            <button
              type="button"
              onClick={onRegister}
            >
              Create one ↗
            </button>
          </div>

          <div className="security-note">
            ◆ &nbsp; YOUR CONNECTION IS ENCRYPTED AND SECURE
          </div>

        </div>

      </section>

    </main>
  );
}

/* =========================================================
   REGISTER
========================================================= */

function RegisterPage({
  onBack,
  onLogin,
}: {
  onBack: () => void;
  onLogin: () => void;
}) {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
          displayName,
          phone,
        }),
      });

      if (!response.ok) {
        throw new Error(
          "Unable to create your account"
        );
      }

      onLogin();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create your account"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="hero-panel">
        <img
          src={heroImage}
          alt="SunFuel electric vehicle"
          className="hero-image"
        />

        <div className="hero-overlay" />

        <header className="hero-header">
          <div className="brand">
            <div className="brand-mark">S</div>
            <span>SUNFUEL</span>
          </div>

          <span className="network-label">
            EV CHARGING NETWORK
          </span>
        </header>

        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="yellow-line" />
            START MOVING
          </div>

          <h2>
            Join
            <br />
            <span>SunFuel.</span>
          </h2>

          <p>
            Create your account and start exploring
            <br />
            a smarter electric charging network.
          </p>
        </div>
      </section>

      <section className="login-panel">
        <button
          className="login-back"
          onClick={onBack}
        >
          ← BACK TO SUNFUEL
        </button>

        <div className="login-inner">
          <div className="login-topline">
            <span>CREATE ACCOUNT</span>
            <span>02</span>
          </div>

          <div className="login-heading">
            <h2>
              Start
              <br />
              moving.
            </h2>

            <p>
              Create your SunFuel account.
            </p>
          </div>

          <form onSubmit={handleRegister}>
            <label className="input-label">
              NAME
              <input
                type="text"
                placeholder="Your name"
                value={displayName}
                onChange={(event) =>
                  setDisplayName(event.target.value)
                }
              />
            </label>

            <label className="input-label">
              EMAIL ADDRESS
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />
            </label>

            <label className="input-label">
              PHONE
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value)
                }
              />
            </label>

            <label className="input-label">
              PASSWORD
              <input
                type="password"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                minLength={8}
                required
              />
            </label>

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            <button
              className="login-button"
              disabled={loading}
            >
              <span>
                {loading
                  ? "CREATING ACCOUNT..."
                  : "CREATE ACCOUNT"}
              </span>

              <b>→</b>
            </button>
          </form>

          <div className="create-account">
            Already have an account?
            <button
              type="button"
              onClick={onLogin}
            >
              Sign in ↗
            </button>
          </div>

          <div className="security-note">
            ◆ &nbsp; YOUR CONNECTION IS ENCRYPTED AND SECURE
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   DASHBOARD
========================================================= */
function Dashboard({
  user,
  onLogout,
}: {
  user: User;
  onLogout: () => void;
}) {
  const [showChargerFinder, setShowChargerFinder] = useState(false);
  const [stations, setStations] = useState<ChargingStation[]>([]);
  const [stationsLoading, setStationsLoading] = useState(true);
  const [stationsError, setStationsError] = useState("");
  const [locating, setLocating] = useState(false);
  const [stationDistances, setStationDistances] =
    useState<Record<string, number>>({});

  const [favoriteStationIds, setFavoriteStationIds] =
    useState<string[]>(() => {
      try {
        const saved = localStorage.getItem("sunfuel-favorite-stations");
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    });

  const [showFavoritesOnly, setShowFavoritesOnly] =
    useState(false);

  function toggleFavorite(stationId: string) {
    setFavoriteStationIds((current) => {
      const next = current.includes(stationId)
        ? current.filter((id) => id !== stationId)
        : [...current, stationId];

      localStorage.setItem(
        "sunfuel-favorite-stations",
        JSON.stringify(next)
      );

      return next;
    });
  }

  const [activeSession, setActiveSession] =
    useState<ChargingSession | null>(null);
  const [sessionHistory, setSessionHistory] =
    useState<ChargingSession[]>([]);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [sessionActionLoading, setSessionActionLoading] = useState(false);
  const [sessionError, setSessionError] = useState("");
  async function loadStations() {
    try {
      const response = await fetch("/api/charging-stations");

      if (!response.ok) {
        throw new Error("Unable to load charging stations.");
      }

      setStations(await response.json());
      setStationsError("");
    } catch (error) {
      console.error("Dashboard station load failed:", error);
      setStationsError(
        "Station availability is unavailable right now."
      );
    } finally {
      setStationsLoading(false);
    }
  }

  useEffect(() => {
    loadStations();
  }, []);

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 18
        ? "Good afternoon"
        : "Good evening";

  async function loadSessions() {
    try {
      setSessionLoading(true);
      setSessionError("");

      const [activeResponse, historyResponse] = await Promise.all([
        fetch("/api/charging-sessions/active", {
          credentials: "include",
        }),
        fetch("/api/charging-sessions/history", {
          credentials: "include",
        }),
      ]);

      if (activeResponse.status === 200) {
        setActiveSession(await activeResponse.json());
      } else if (activeResponse.status === 204) {
        setActiveSession(null);
      } else if (!activeResponse.ok) {
        throw new Error("Unable to load active charging session.");
      }

      if (!historyResponse.ok) {
        throw new Error("Unable to load charging history.");
      }

      setSessionHistory(await historyResponse.json());
    } catch (error) {
      console.error("Charging session load failed:", error);
      setSessionError(
        error instanceof Error
          ? error.message
          : "Unable to load charging sessions."
      );
    } finally {
      setSessionLoading(false);
    }
  }

  async function startCharging(stationId: string) {
    if (sessionActionLoading || activeSession) {
      return;
    }

    try {
      setSessionActionLoading(true);
      setSessionError("");

      const response = await fetch("/api/charging-sessions", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chargingStationId: stationId,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to start charging session."
        );
      }

      setActiveSession(data);
      await Promise.all([
        loadSessions(),
        loadStations(),
      ]);
    } catch (error) {
      console.error("Start charging failed:", error);
      setSessionError(
        error instanceof Error
          ? error.message
          : "Unable to start charging."
      );
    } finally {
      setSessionActionLoading(false);
    }
  }

  async function stopCharging() {
    if (!activeSession || sessionActionLoading) {
      return;
    }

    try {
      setSessionActionLoading(true);
      setSessionError("");

      const response = await fetch(
        `/api/charging-sessions/${activeSession.id}/stop`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to stop charging session."
        );
      }

      setActiveSession(null);
      await Promise.all([
        loadSessions(),
        loadStations(),
      ]);
    } catch (error) {
      console.error("Stop charging failed:", error);
      setSessionError(
        error instanceof Error
          ? error.message
          : "Unable to stop charging."
      );
    } finally {
      setSessionActionLoading(false);
    }
  }

  useEffect(() => {
    loadSessions();
  }, []);

  const visibleStations = showFavoritesOnly
    ? stations.filter((station) =>
        favoriteStationIds.includes(station.id)
      )
    : stations;

  const availableStations = stations.filter(
    (station) => station.status === "AVAILABLE"
  );

  const availablePorts = stations.reduce(
    (total, station) => total + station.availablePorts,
    0
  );

  const totalPorts = stations.reduce(
    (total, station) => total + station.totalPorts,
    0
  );

  const availabilityPercent =
    totalPorts > 0
      ? Math.round((availablePorts / totalPorts) * 100)
      : 0;

  function distanceInKilometers(
    latitude: number,
    longitude: number,
    station: ChargingStation
  ) {
    const toRadians = (value: number) =>
      (value * Math.PI) / 180;

    const earthRadiusKm = 6371;

    const latitudeDifference = toRadians(
      station.latitude - latitude
    );

    const longitudeDifference = toRadians(
      station.longitude - longitude
    );

    const a =
      Math.sin(latitudeDifference / 2) ** 2 +
      Math.cos(toRadians(latitude)) *
        Math.cos(toRadians(station.latitude)) *
        Math.sin(longitudeDifference / 2) ** 2;

    return (
      earthRadiusKm *
      2 *
      Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
      )
    );
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setStationsError(
        "Location is not available in this browser. Use the charger finder instead."
      );
      return;
    }

    setLocating(true);
    setStationsError("");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const distances = Object.fromEntries(
          stations.map((station) => [
            station.id,
            distanceInKilometers(
              coords.latitude,
              coords.longitude,
              station
            ),
          ])
        );

        const nearestFirst = [...stations].sort(
          (first, second) =>
            distances[first.id] -
            distances[second.id]
        );

        setStations(nearestFirst);
        setStationDistances(distances);
        setLocating(false);
      },
      () => {
        setLocating(false);
        setStationsError(
          "Location access was not available. Search by city instead."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  return (
    <main className="premium-dashboard">

      <aside className="premium-sidebar">

        <div className="premium-brand">
          <div className="premium-brand-mark">S</div>

          <div>
            <strong>SUNFUEL</strong>
            <span>EV CHARGING NETWORK</span>
          </div>
        </div>

        <nav className="premium-sidebar-nav">

          <button className="premium-nav-item active">
            <span>⌂</span>
            Dashboard
          </button>

          <button
            className="premium-nav-item"
            onClick={() =>
              setShowChargerFinder(true)
            }
          >
            <span>⌕</span>
            Find Charger
          </button>

          <button
            className="premium-nav-item"
            onClick={() =>
              document
                .getElementById("dashboard-activity")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            <span>ϟ</span>
            My Sessions
          </button>

          <button
            className="premium-nav-item"
            onClick={() =>
              document
                .getElementById("dashboard-activity")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            <span>◷</span>
            History
          </button>

          <button
            className={`premium-nav-item${showFavoritesOnly ? " active" : ""}`}
            onClick={() => {
              setShowFavoritesOnly((current) => !current);
              setTimeout(() => {
                document
                  .getElementById("dashboard-stations")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 0);
            }}
          >
            <span>♡</span>
            Favorites
            {favoriteStationIds.length > 0 && (
              <small>{favoriteStationIds.length}</small>
            )}
          </button>

          <button
            className="premium-nav-item"
            onClick={() =>
              document
                .getElementById("dashboard-profile")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span>♙</span>
            Profile
          </button>

          <button
            className="premium-nav-item"
            onClick={() =>
              document
                .getElementById("dashboard-support")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span>♧</span>
            Support
          </button>

        </nav>

        <div className="premium-sidebar-bottom">

          <div className="premium-upgrade">

            <div className="premium-upgrade-title">
              Go Premium
              <span>◇</span>
            </div>

            <p>
              Unlock exclusive benefits
              and lower charging rates.
            </p>

            <button>
              UPGRADE NOW
              <span>→</span>
            </button>

          </div>

          <div className="premium-sidebar-car">
            <img
              src={heroImage}
              alt=""
            />
          </div>

          <div className="premium-sidebar-footer">
            <strong>SUNFUEL</strong>
            <span>Powering the future.</span>
          </div>

          <button className="premium-theme">
            ◐
            <span>Dark Mode</span>
          </button>

        </div>

      </aside>

      <section className="premium-dashboard-main">

        <header className="premium-dashboard-header" id="dashboard-profile">

          <div>
            <span className="premium-overline">
              SUNFUEL / DRIVER DASHBOARD
            </span>

            <h1>
              {greeting},{" "}
              <strong>{user.displayName}.</strong>
              <span className="wave">👋</span>
            </h1>

            <p>
              Let's power a cleaner tomorrow. ⚡
            </p>
          </div>

          <div className="premium-profile">

            <button
              className="premium-notification"
              aria-label="Notifications"
            >
              ♧
              <i />
            </button>

            <div className="premium-avatar">
              {user.displayName
                ?.charAt(0)
                .toUpperCase()}
            </div>

            <div className="premium-profile-copy">
              <strong>{user.displayName}</strong>
              <span>EV DRIVER</span>
            </div>

            <button
              className="premium-profile-menu"
              onClick={onLogout}
              title="Log out of SunFuel"
              aria-label="Log out of SunFuel"
            >
              LOG OUT
            </button>

          </div>

        </header>

        <section className="premium-stats">

          <article>
            <div className="premium-stat-icon yellow">
              ⚡
            </div>

            <div>
              <span>NETWORK STATUS</span>
              <strong>
                {stationsLoading
                  ? "Checking..."
                  : stationsError
                    ? "Limited"
                    : "Excellent"}
              </strong>

              <small>
                {stationsError
                  ? "Availability needs attention"
                  : "Live station availability"}
              </small>
            </div>
          </article>

          <article>
            <div className="premium-stat-icon">
              ⌖
            </div>

            <div>
              <span>TOTAL STATIONS</span>
              <strong>
                {stationsLoading
                  ? "—"
                  : stations.length}
              </strong>

              <small>
                SunFuel network
              </small>
            </div>
          </article>

          <article>
            <div className="premium-stat-icon">
              ϟ
            </div>

            <div>
              <span>AVAILABLE PORTS</span>
              <strong>
                {stationsLoading
                  ? "—"
                  : availablePorts}
              </strong>

              <small>
                {availabilityPercent}% live availability
              </small>
            </div>
          </article>

          <article>
            <div className="premium-stat-icon green">
              ◌
            </div>

            <div>
              <span>AVAILABLE STATIONS</span>
              <strong>
                {stationsLoading
                  ? "—"
                  : availableStations.length}
              </strong>

              <small>
                Ready to charge
              </small>
            </div>
          </article>

        </section>

        <section className="premium-main-grid">

          <article className="premium-charge-hero">

            <div className="premium-charge-image">
              <img
                src={heroImage}
                alt=""
              />
            </div>

            <div className="premium-charge-overlay" />

            <div className="premium-charge-content">

              <span className="premium-charge-kicker">
                READY TO CHARGE
              </span>

              <h2>
                Find a station
                <br />
                and start your
                <br />
                next journey.
              </h2>

              <p>
                Locate nearby chargers
                and power up in minutes.
              </p>

              <div className="premium-charge-actions">

                <button
                  className="premium-yellow-button"
                  onClick={() =>
                    setShowChargerFinder(true)
                  }
                >
                  FIND A CHARGER
                  <span>→</span>
                </button>

                <button
                  className="premium-outline-button"
                  onClick={useMyLocation}
                  disabled={
                    locating ||
                    stationsLoading
                  }
                >
                  ⌖
                  {locating
                    ? " LOCATING..."
                    : " USE MY LOCATION"}
                </button>

              </div>

            </div>

            <div className="premium-charge-bolt">
              ⚡
            </div>

          </article>

          <article className="premium-insight-card">

            <div className="premium-insight-top">
              <span>YOUR SUNFUEL NETWORK</span>
              <span className="premium-live-dot">
                ● LIVE
              </span>
            </div>

            <div className="premium-insight-number">
              {stationsLoading
                ? "—"
                : `${availablePorts}`}
            </div>

            <h3>
              charging ports
              <br />
              available now.
            </h3>

            <p>
              {stations.length > 0
                ? `${availableStations.length} stations are currently ready for your next charge.`
                : "Discover the SunFuel network and find your next charge."}
            </p>

            <div className="premium-insight-line">
              <span
                style={{
                  width: `${Math.min(
                    availabilityPercent,
                    100
                  )}%`,
                }}
              />
            </div>

            <small>
              {availabilityPercent}% network port availability
            </small>

          </article>

        </section>

        <section className="premium-section">

          <div className="premium-section-heading">

            <div>
              <span>CHARGING NETWORK</span>
              <h2>
                Nearby <em>stations.</em>
              </h2>
            </div>

            <button
              onClick={() =>
                setShowChargerFinder(true)
              }
            >
              VIEW ALL →
            </button>

          </div>

          {stationsError && (
            <div className="premium-error">
              {stationsError}
            </div>
          )}

          {stationsLoading ? (
            <div className="premium-loading">
              LOADING SUNFUEL NETWORK...
            </div>
          ) : stations.length === 0 ? (
            <div className="premium-empty">
              <strong>
                No stations available.
              </strong>

              <p>
                Open the charger finder
                to search by city.
              </p>

              <button
                onClick={() =>
                  setShowChargerFinder(true)
                }
              >
                FIND A CHARGER →
              </button>
            </div>
          ) : (
            <div className="premium-station-grid">

              {visibleStations.slice(0, 4).map(
                (station) => (
                  <article
                    key={station.id}
                    className={`premium-station-card ${station.status.toLowerCase()}`}
                  >

                    <div className="premium-station-icon">
                      ϟ
                    </div>

                    <div className="premium-station-status">
                      <span />
                      {station.status}

                      <button
                        className={`premium-station-favorite${
                          favoriteStationIds.includes(station.id)
                            ? " is-favorite"
                            : ""
                        }`}
                        onClick={() => toggleFavorite(station.id)}
                        aria-label={
                          favoriteStationIds.includes(station.id)
                            ? `Remove ${station.name} from favorites`
                            : `Add ${station.name} to favorites`
                        }
                        title={
                          favoriteStationIds.includes(station.id)
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                      >
                        {favoriteStationIds.includes(station.id) ? "♥" : "♡"}
                      </button>
                    </div>

                    <h3>
                      {station.name}
                    </h3>

                    <p>
                      {station.address}
                    </p>

                    <div className="premium-station-data">

                      <span>
                        <strong>
                          {station.availablePorts}/
                          {station.totalPorts}
                        </strong>
                        PORTS
                      </span>

                      <span>
                        <strong>
                          {station.powerKw} kW
                        </strong>
                        POWER
                      </span>

                    </div>

                    {stationDistances[
                      station.id
                    ] !== undefined && (
                      <div className="premium-distance">
                        ⌖{" "}
                        {stationDistances[
                          station.id
                        ].toFixed(1)}{" "}
                        km away
                      </div>
                    )}

                    {station.status === "AVAILABLE" ? (
                      <button
                        className="premium-station-action"
                        onClick={() => startCharging(station.id)}
                        disabled={
                          sessionActionLoading || activeSession !== null
                        }
                      >
                        {sessionActionLoading && !activeSession
                          ? "STARTING..."
                          : "START CHARGING"}
                        <span>→</span>
                      </button>
                    ) : (
                      <div className="premium-station-action premium-station-disabled">
                        {station.status}
                      </div>
                    )}

                    <a
                      className="premium-station-action"
                      href={`https://www.google.com/maps/search/?api=1&query=${station.latitude},${station.longitude}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      DIRECTIONS
                      <span>→</span>
                    </a>

                  </article>
                )
              )}

            </div>
          )}

        </section>

        <section
          className="premium-activity"
          id="dashboard-activity"
        >
          <div>
            <span>MY SESSIONS</span>
            <h2>
              Your charging
              <br />
              <em>journey.</em>
            </h2>
            <p>
              Your active charge and completed charging history.
            </p>
          </div>

          {sessionError && (
            <div className="premium-session-error">
              {sessionError}
            </div>
          )}

          {activeSession && (
            <article className="premium-active-session">
              <div className="premium-active-session-top">
                <span className="premium-session-live">
                  <i /> LIVE CHARGING
                </span>
                <span>ACTIVE</span>
              </div>

              <h3>{activeSession.stationName}</h3>
              <p>{activeSession.stationAddress}</p>

              <div className="premium-active-session-grid">
                <div>
                  <span>STARTED</span>
                  <strong>
                    {new Date(activeSession.startedAt).toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit" }
                    )}
                  </strong>
                </div>

                <div>
                  <span>ENERGY</span>
                  <strong>
                    {activeSession.energyKwh ?? "—"} kWh
                  </strong>
                </div>

                <div>
                  <span>COST</span>
                  <strong>
                    {activeSession.cost != null
                      ? `₹${Number(activeSession.cost).toFixed(2)}`
                      : "—"}
                  </strong>
                </div>
              </div>

              <button
                className="premium-stop-button"
                onClick={stopCharging}
                disabled={sessionActionLoading}
              >
                {sessionActionLoading
                  ? "STOPPING..."
                  : "STOP CHARGING"}
              </button>
            </article>
          )}

          {!activeSession && !sessionLoading && sessionHistory.length === 0 && (
            <div className="premium-activity-empty">
              <div className="premium-activity-icon">
                ⚡
              </div>
              <strong>No session history yet</strong>
              <span>
                Start your first SunFuel charge and your journey will appear here.
              </span>
              <button
                onClick={() => setShowChargerFinder(true)}
              >
                START YOUR NEXT CHARGE →
              </button>
            </div>
          )}

          {sessionLoading && (
            <div className="premium-activity-empty">
              <div className="premium-activity-icon">⚡</div>
              <strong>Loading your sessions...</strong>
              <span>
                Checking your active charge and recent charging history.
              </span>
            </div>
          )}

          {!sessionLoading && sessionHistory.length > 0 && (
            <div className="premium-session-history">
              <div className="premium-session-history-heading">
                <strong>RECENT CHARGING</strong>
                <span>{sessionHistory.length} sessions</span>
              </div>

              {sessionHistory.slice(0, 6).map((session) => (
                <article
                  className="premium-session-row"
                  key={session.id}
                >
                  <div className="premium-session-row-icon">
                    ⚡
                  </div>

                  <div className="premium-session-row-station">
                    <strong>{session.stationName}</strong>
                    <span>{session.stationAddress}</span>
                  </div>

                  <div>
                    <span>DATE</span>
                    <strong>
                      {new Date(session.startedAt).toLocaleDateString(
                        [],
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>ENERGY</span>
                    <strong>
                      {session.energyKwh ?? "—"} kWh
                    </strong>
                  </div>

                  <div>
                    <span>COST</span>
                    <strong>
                      {session.cost != null
                        ? `₹${Number(session.cost).toFixed(2)}`
                        : "—"}
                    </strong>
                  </div>

                  <span className="premium-session-complete">
                    {session.status}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="premium-quick-actions" id="dashboard-support">

          <button
            onClick={() =>
              setShowChargerFinder(true)
            }
          >
            <span>⌖</span>

            <div>
              <strong>Find Charger</strong>
              <small>
                Locate nearby stations
              </small>
            </div>
          </button>

          <button
            onClick={useMyLocation}
            disabled={locating}
          >
            <span>◉</span>

            <div>
              <strong>
                {locating
                  ? "Locating..."
                  : "Use My Location"}
              </strong>
              <small>
                Find the closest charger
              </small>
            </div>
          </button>

          <button
            onClick={() =>
              document
                .getElementById("dashboard-activity")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            <span>◷</span>

            <div>
              <strong>My Sessions</strong>
              <small>
                View charging activity
              </small>
            </div>
          </button>

          <button>
            <span>♧</span>

            <div>
              <strong>Support</strong>
              <small>
                We're here to help
              </small>
            </div>
          </button>

        </section>

        <footer className="premium-dashboard-footer">
          <span>
            SUNFUEL © 2026
          </span>

          <span>
            POWERING THE NEXT JOURNEY
          </span>
        </footer>

      </section>

      {showChargerFinder && (
        <ChargerFinderModal
          onClose={() =>
            setShowChargerFinder(false)
          }
        />
      )}

    </main>
  );
}

export default App;
