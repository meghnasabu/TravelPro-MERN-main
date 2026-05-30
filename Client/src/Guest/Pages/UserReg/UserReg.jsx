import axios from "axios";
import styles from "./userreg.module.css";
import { useState } from "react";

const UserReg = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [contact, setContact] = useState('');
    const [photo, setPhoto] = useState('');
    const [address, setAddress] = useState('');

    const handleSave = (e) => {
        e.preventDefault();

        // REGEX PATTERNS
        const nameRegex = /^[A-Za-z\s]{3,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        const contactRegex = /^[0-9]{10}$/;

        // VALIDATIONS
        if (!nameRegex.test(name)) {
            alert("Name must contain only letters and at least 3 characters");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Enter a valid email address");
            return;
        }

        if (!passwordRegex.test(password)) {
            alert("Password must be at least 6 characters and contain letters and numbers");
            return;
        }

        if (!contactRegex.test(contact)) {
            alert("Contact number must be 10 digits");
            return;
        }

        if (!photo) {
            alert("Please upload a profile photo");
            return;
        }

        if (address.trim() === "") {
            alert("Address cannot be empty");
            return;
        }

        const Fdata = new FormData();
        Fdata.append("userName", name);
        Fdata.append("userEmail", email);
        Fdata.append("userPassword", password);
        Fdata.append("userPhoto", photo);
        Fdata.append("userContact", contact);
        Fdata.append("userAddress", address);

        axios.post('http://localhost:5000/user', Fdata)
            .then(res => {
                setName('');
                setEmail('');
                setPassword('');
                setContact('');
                setPhoto('');
                setAddress('');
                alert(res.data.message);
            })
            .catch(console.error);
    };

    return (
        <div className={styles.page}>
            <div className={styles.overlay}></div>

            <div className={styles.card}>
                <div className={styles.badge}>Horizons Membership</div>

                <h2 className={styles.title}>Create Account</h2>
                <p className={styles.subtitle}>
                    Join Horizons Travel Collective and begin your next journey with us
                </p>

                <form onSubmit={handleSave} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Address</label>
                        <input
                            type="text"
                            placeholder="Enter your Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Profile Photo</label>
                        <input
                            type="file"
                            onChange={(e) => setPhoto(e.target.files[0])}
                            className={styles.fileInput}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Contact Number</label>
                        <input
                            type="text"
                            placeholder="Enter Your Contact"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                        />
                    </div>

                    <button type="submit" className={styles.btn}>
                        <span>Register</span>
                        <span className={styles.arrow}>→</span>
                    </button>
                </form>

                <div className={styles.footerText}>
                    © 2026 Horizons Travel Collective
                </div>
            </div>
        </div>
    );
};

export default UserReg;