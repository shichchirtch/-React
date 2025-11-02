import { useLocation, useNavigate } from "react-router-dom";

function HomePage() {
    const location = useLocation();
    const navigate = useNavigate();

    // сначала смотрим state от навигации (только что переданный)
    const navLogged = location.state?.logged;
    const navMessage = location.state?.loginMessage;

    // если state от навигации есть — используем его, иначе fallback на localStorage
    const isLogged =
        typeof navLogged === "boolean"
            ? navLogged
            : localStorage.getItem("isLoggedIn") === "true";

    const message = navMessage ?? localStorage.getItem("loginMessage") ?? "";

    function handleLogoutHere() {
        // чистим localStorage и перенаправляем на /login (или остаёмся на / с обновл. UI)
        localStorage.setItem("isLoggedIn", "false");
        localStorage.setItem("loginMessage", "You are logged out");

        // можно либо перерендерить текущую страницу (например, через state),
        // либо перейти на login:
        navigate("/login", { replace: true });
    }

    return (
        <div>
            <h1>Home Page</h1>

            <div>
                {isLogged ? (
                    <p>Authorized — {message || "You are logged in"}</p>
                ) : (
                    <p>You are logged out</p>
                )}
            </div>

            <div style={{ marginTop: 20 }}>
                {isLogged ? (
                    <button onClick={handleLogoutHere}>Logout</button>
                ) : (
                    <button onClick={() => navigate("/login")}>Go to Login</button>
                )}
            </div>
        </div>
    );
}

export default HomePage;
