import React, { useState, useEffect } from 'react';
import { FiMail, FiLock, FiCheck } from 'react-icons/fi';
import InputField from './InputField';
import Button from './Button';

/**
 * LoginForm component handling inputs, validations, states, and mock authentication.
 * @param {function} onAuthStart - Callback when mock authentication starts (for loader/alerts)
 * @param {function} onAuthSuccess - Callback when login succeeds with user details
 * @param {function} onAuthError - Callback when login fails with error message
 */
const LoginForm = ({ onAuthStart, onAuthSuccess, onAuthError }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Email Validation regex
  const validateEmail = (email) => {
    if (!email) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return '';
  };

  // Password Validation
  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  // Run validation on form data change
  useEffect(() => {
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    setErrors({
      email: emailError,
      password: passwordError,
    });

    // Form is valid if no errors exist and fields are not empty
    setIsFormValid(!emailError && !passwordError && formData.email !== '' && formData.password !== '');
  }, [formData.email, formData.password]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields touched on submit attempt
    setTouched({
      email: true,
      password: true,
    });

    if (!isFormValid) return;

    setLoading(true);
    onAuthStart();

    // Simulate mock API authentication call with a timeout
    setTimeout(() => {
      setLoading(false);
      
      // Hardcoded Credentials
      const correctEmail = 'admin@saas.com';
      const correctPassword = 'password123';

      if (
        formData.email.toLowerCase() === correctEmail &&
        formData.password === correctPassword
      ) {
        onAuthSuccess({
          email: formData.email,
          remembered: formData.rememberMe,
        });
      } else {
        onAuthError('Invalid email or password. Hint: admin@saas.com / password123');
      }
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <InputField
        label="Email Address"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.email ? errors.email : ''}
        leftIcon={FiMail}
        required
      />

      <InputField
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.password ? errors.password : ''}
        leftIcon={FiLock}
        required
      />

      <div className="form-options">
        <label className="checkbox-container">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
          />
          <span className="custom-checkbox">
            <FiCheck size={12} />
          </span>
          Remember Me
        </label>
        
        <a 
          href="#forgot-password" 
          className="forgot-link"
          onClick={(e) => {
            e.preventDefault();
            alert('Password recovery link sent to your registered email (Mock)!');
          }}
        >
          Forgot Password?
        </a>
      </div>

      <Button
        type="submit"
        disabled={!isFormValid}
        loading={loading}
      >
        Sign In to Platform
      </Button>

      <div className="form-footer" style={{ marginTop: '16px', fontSize: '0.8rem', opacity: 0.8 }}>
        <span>Demo Credentials: <strong>admin@saas.com</strong> / <strong>password123</strong></span>
      </div>
    </form>
  );
};

export default LoginForm;
