import './SignUpForm.css'

export default function SignUpForm() {
    return (
        <form className='signup-form'>
            <h2>Sign Up</h2>

            <label htmlFor="name">Name
            <input type="text" name="name" id="name"/>
            </label>

            <label htmlFor="username">Username
            <input type="username" name="username" id="username"/>
            </label>

            <label htmlFor="password">Password
            <input type="password" name="password" id="password"/>
            </label>
            
            <button type="submit">Sign Up</button>
        </form>
    )
}
