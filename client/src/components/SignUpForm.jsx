import './SignUpForm.css';

export default function SignUpForm() {
    return (
        <form className="signup-form">
            <h2>Sign Up</h2>

            <label htmlFor="first-name">
                First Name
                <input type="text" name="first-name" id="first-name" />
            </label>

            <label htmlFor="last-name">
                Last Name
                <input type="text" name="last-name" id="last-name" />
            </label>

            <label htmlFor="username">
                Username
                <input type="username" name="username" id="username" />
            </label>

            <label htmlFor="password">
                Password
                <input type="password" name="password" id="password" />
            </label>

            <label htmlFor="confirm-password">
                Confirm Password
                <input type="password" name="confirm-password" id="confirm-password" />
            </label>

            <button type="submit">Sign Up</button>
        </form>
    );
}
