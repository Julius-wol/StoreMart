import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button } from "react-bootstrap";

const LoginForm = () => {
    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");
    const [error, seterror] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === "admin" && password === "admin") {
            navigate("/");
        } else {
            seterror("Invalid username or password");
        }
    }
    return (
        <div className="col-lg-6 mx-auto">
            <h2> Login Form</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>UserName</Form.Label>
                    <Form.Control type="text" value={username} required onChange={(e) => setusername(e.target.value)} />
                </Form.Group>
                <Form.Group>
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="Password" value={password} required onChange={(e) => setpassword(e.target.value)} />
                </Form.Group>
                <Button className="form-control mt-2 btn btn-primary" type="submit">
                    Login
                </Button>
            </Form>
        </div>
    );
}

export default LoginForm;