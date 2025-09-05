import { useEffect, useState } from "react";
import { http, API_BASE } from "./api";


export default function App() {
  const [me, setMe] = useState(null);


  const loadMe = async () => {
    try {
      const { data } = await http.get("/api/me");
      setMe(data);
    } catch (error) {
      setMe({ authenticated: false });
    }
  };


  useEffect(() => {
    loadMe();
  }, []);


  const login = () => {
    window.location.href = `${API_BASE}/oauth2/authorization/google`;
  };


  const logout = async () => {
    await http.post("/api/logout");
    await loadMe();
  };


  if (!me) return <p>Loading...</p>;


  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Google Login with React & Spring Boot</h1>


      {me.authenticated ? (
        <div>
          <p>Signed in as <strong>{me.name}</strong> ({me.email})</p>
          {me.picture && (
            <img
              src={me.picture}
              alt="avatar"
              width={64}
              height={64}
              style={{ borderRadius: 8 }}
            />
          )}
          <div style={{ marginTop: 12 }}>
            <button onClick={logout}>Logout</button>
          </div>
        </div>
      ) : (
        <button onClick={login}>Sign in with Google</button>
      )}
    </div>
  );
}