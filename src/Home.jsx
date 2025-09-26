import { useContext, useState, useEffect } from "react";
import { AuthContext } from "./services/context/AuthContext";
import axios from "axios";

export function Home() {
    const { user, loggedIn, handleLogin, logout } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            let response = await axios.post("http://localhost:8000/api/token/", {
                username,
                password
            });

            if (response.status === 200) {
                // ✅ Use "access" instead of "token"
                let token = response.data.access;
                handleLogin(username, token);
                alert("Login successful");
            }
        } catch (error) {
            console.error(error);
            alert("Login failed");
        }
    };

    const handleLogout = () => {
        logout();
        alert("Logged out");
    };

    return (
        <>
            <h1>Home Page</h1>
            <h1>{user}</h1>
            <h1>{loggedIn ? "Logged In" : "Logged Out"}</h1>

            <input
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={login}>Login</button>
            <button onClick={handleLogout}>Logout</button>

            {loggedIn && (
                <>
                    <h2>Welcome, {user}</h2>
                    <Products />
                </>
            )}
        </>
    );
}

function Products() {
    const [products, setProducts] = useState([]);
    const { token } = useContext(AuthContext);

    const getProducts = async () => {
        try {
            console.log("Fetching products with token:", token);
            let response = await axios.get("http://localhost:8000/api/products/", {
                headers: {
                    Authorization: `Bearer ${token}`, // ✅ Correct header
                },
            });

            if (response.status === 200) {
                setProducts(response.data);
            }
        } catch (error) {
            console.error("Failed to fetch products", error);
            alert("Failed to fetch products");
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <>
            <h2>Products</h2>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>{product.name}</li>
                ))}
            </ul>
        </>
    );
}
