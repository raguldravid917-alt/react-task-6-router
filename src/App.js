import React, { useEffect, useState } from "react";
import {
  NavLink,
  Routes,
  Route,
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";
import "./App.css";

// Layout with Navbar
function Layout() {
  return (
    <div className="app">
      <header className="nav">
        <div className="logo">Task 6 — Router App</div>
        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/users" className="nav-link">
            Users
          </NavLink>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </main>
    </div>
  );
}

// Home Page
function Home() {
  return (
    <section className="card hero">
      <h1>Welcome to Task 6</h1>
      <p>
        This project uses <strong>React Router</strong> with a{" "}
        <strong>Users</strong> page and dynamic <strong>User Details</strong>{" "}
        route.
      </p>
      <Link to="/users" className="primary-btn">
        View Users
      </Link>
    </section>
  );
}

// About Page
function About() {
  return (
    <section className="card">
      <h2>About This App</h2>
      <p>
        <strong>Features:</strong>
      </p>
      <ul>
        <li>Home / About / Users / User Details pages</li>
        <li>Dynamic route: <code>/users/:id</code></li>
        <li>Data from public API (JSONPlaceholder)</li>
        <li>Unique gradient UI with interactive cards</li>
      </ul>
    </section>
  );
}

// Users Page – list
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h2 className="page-title">Users</h2>

      {loading && <p className="muted">Loading users…</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="grid">
        {!loading &&
          !error &&
          users.map((u) => (
            <Link
              to={`/users/${u.id}`}
              key={u.id}
              className="card user-card"
            >
              <div className="avatar">
                {u.name.charAt(0)}
              </div>
              <h3>{u.name}</h3>
              <p className="muted">@{u.username}</p>
              <p className="small">{u.email}</p>
              <span className="tag">{u.address.city}</span>
            </Link>
          ))}
      </div>
    </section>
  );
}

// User Details Page – dynamic route /users/:id
function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (!res.ok) throw new Error("User not found");
        const data = await res.json();
        if (!cancelled) setUser(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUser();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p className="muted">Loading user details…</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!user) return <p className="error">No user data.</p>;

  return (
    <section className="card detail-card">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-header">
        <div className="avatar large">
          {user.name.charAt(0)}
        </div>
        <div>
          <h2>{user.name}</h2>
          <p className="muted">@{user.username}</p>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <h3>Contact</h3>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>
            Website:{" "}
            <a
              href={`http://${user.website}`}
              target="_blank"
              rel="noreferrer"
            >
              {user.website}
            </a>
          </p>
        </div>
        <div>
          <h3>Address</h3>
          <p>
            {user.address.street}, {user.address.suite}
            <br />
            {user.address.city} – {user.address.zipcode}
          </p>

          <h3>Company</h3>
          <p>
            <strong>{user.company.name}</strong>
            <br />
            {user.company.catchPhrase}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Layout;
