import React, { useState, useEffect } from "react";

function Login() {
    const [datas, setDatas] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        fetch("/data.json")
            .then(res => res.json())
            .then(data => setDatas(data));
    }, []);

    const submitButtonClick = (ev: any) => {
        ev.preventDefault();

        // REGEX patterns
        const nameRegex = /^[A-Za-zƏəÖöÜüĞğŞşÇçİı ]{3,30}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+994(50|51|55|70|77|10|99|60)[0-9]{7}$/;

        // Name validation
        if (!nameRegex.test(name)) {
            alert("Name must contain only letters and be at least 3 characters long!");
            return;
        }

        // Email validation
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        // Phone validation
        if (!phoneRegex.test(phone)) {
            alert("Please enter a valid Azerbaijani phone number! Example: +994501234567");
            return;
        }

        alert("Order confirmed!");
    };

    return (
        <div className="checkout-box">
            <form onSubmit={submitButtonClick}>
                <h1>Order Checkout</h1>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    required
                />

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    required
                />

                <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+994501234567"
                    required
                />

                <p className="total">
                    Total: <span className="total-price">128 000 usd.</span>
                </p>

                <button className="submitButton" type="submit">
                    Place Order
                </button>
            </form>
        </div>
    );
}

export default Login;
