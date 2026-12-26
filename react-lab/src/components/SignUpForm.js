import React, { useState } from 'react';

const emptyForm = { username: '', password: '', remember: false };

function SignUpForm({ onSignUp }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.username.trim()) return setError('Please enter a user name.');
    if (form.password.length < 6) return setError('The password needs at least 6 characters.');
    setError('');
    // Only the name leaves the form. The password is never stored.
    onSignUp(form.username.trim());
    setForm(emptyForm);
  };

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <h2>SIGN UP</h2>
      <label>
        User Name
        <input name="username" value={form.username} onChange={handleChange} />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </label>
      <div className="row">
        <button type="submit">Submit</button>
        <label className="remember">
          <input name="remember" type="checkbox" checked={form.remember} onChange={handleChange} />
          Remember me
        </label>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default SignUpForm;
