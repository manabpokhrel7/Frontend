export default function Register() {
  <>
  <div className="login-page">
  <div className="login-card register-card">
    <div className="login-header">
      <h1>Create Account</h1>
      <p>Fill in your details to get started.</p>
    </div>

    <form className="login-form">

      {/* Full Name */}
      <div className="form-group">
        <label htmlFor="fullName">Full Name</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="Enter your full name"
          autoComplete="name"
          required
        />
      </div>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
      </div>

      {/* Password */}
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Create a password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <small className="input-hint">
          Password must be at least 8 characters.
        </small>
      </div>

      {/* Confirm Password */}
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm your password"
          autoComplete="new-password"
          required
        />
      </div>

      {/* Terms */}
      <div className="form-options register-options">
        <label className="terms-label">
          <input type="checkbox" name="terms" required />
          <span>
            I agree to the <a href="/terms">Terms of Service</a> and{" "}
            <a href="/privacy">Privacy Policy</a>
          </span>
        </label>
      </div>

      {/* Submit */}
      <button type="submit" className="login-button">
        Create Account
      </button>

    </form>

    <div className="login-footer">
      <p>
        Already have an account? <a href="/login">Sign In</a>
      </p>
    </div>
  </div>
</div>
</>
}