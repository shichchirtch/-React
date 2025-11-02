import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    // локальный флаг для UI кнопки
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        // инициализация из localStorage (чтобы кнопка сразу корректно показывала состояние)
        return localStorage.getItem("isLoggedIn") === "true";
    });
    const navigate = useNavigate();

    function handleLoginLogout() {
        const newState = !isLoggedIn;
        setIsLoggedIn(newState);

        // сохраняем в localStorage — надёжно между перезагрузками
        localStorage.setItem("isLoggedIn", newState ? "true" : "false");
        localStorage.setItem(
            "loginMessage",
            newState ? "You are logged in" : "You are logged out"
        );

        // сразу переходим на Home и передаём состояние (необязательно, но удобно)
        navigate("/", {
            state: {
                loginMessage: newState ? "You are logged in" : "You are logged out",
                logged: newState,
            },
        });
    }

    return (
        <div>
            <h1>Login Page</h1>

            <button onClick={handleLoginLogout} style={{ margin: "20px" }}>
                {isLoggedIn ? "Log out" : "Log in"}
            </button>

            <p>Current (local) state: {isLoggedIn ? "logged in" : "logged out"}</p>
        </div>
    );
}

export default LoginPage;
