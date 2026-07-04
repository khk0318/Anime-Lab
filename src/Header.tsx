import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { TiLightbulb } from "react-icons/ti";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";
import { RxDragHandleHorizontal } from "react-icons/rx";

// login function
const login = async () => {
  const provider = new GoogleAuthProvider();

  await signInWithPopup(auth, provider);
};

// logout function
const logout = async () => {
  await signOut(auth);
};

type Props = {
  search: string;
  setSearch: (value: string) => void;
};

export default function Header({ search, setSearch }: Props) {
  const [black, setBlack] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setBlack(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/SearchResult/${search}`);
  };

  // user setting
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  // ボタンのメニュー追加
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`header ${black ? "header-black" : ""}`}>
      <Link to="/" className="header-title">
        <h1 className="logo">Anime Lab</h1>
      </Link>

      <div className="header-right">
        <div className="search-box">
          <TiLightbulb className="search-icon" />
          <input
            className="search"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
        </div>

        {user ? (
          <div className="user-area">
            <img
              src={user.photoURL ?? ""}
              className="profile-image"
              onClick={() => setMenuOpen(!menuOpen)}
            />

            {menuOpen && (
              <div className="menu">
                <button className="logout" onClick={logout}>ログアウト</button>
              </div>
            )}
          </div>
        ) : (
          <div className="user-area">
            <button
              className="login-button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <RxDragHandleHorizontal color="white" size="25px" />
            </button>

            {menuOpen && (
              <div className="menu">
                <button onClick={login}>ログイン</button>
                <button>お気に入り</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
