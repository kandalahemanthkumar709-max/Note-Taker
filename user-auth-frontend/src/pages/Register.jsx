import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerUser } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Joi from 'joi';
import '../styles/Register.css';

function Register() {
    const dispatch = useDispatch();
    const error = useSelector((state)  => {
        return state.auth.error
    })
    const navigate = useNavigate();
    const redirectToLogin = () => {
        navigate('/login');
    };
    const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  // Password requirement checks
  const getPasswordStrength = () => {
    const password = formData.password;
    return {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    };
  };

  const passwordStrength = getPasswordStrength();

  // Define Joi schema
  const schema = Joi.object({
    username: Joi.string()
      .alphanum()
      .min(3)
      .max(30)
      .required()
      .messages({
        'string.empty': 'Username is required',
        'string.alphanum': 'Username must contain only alphanumeric characters',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username must not exceed 30 characters',
      }),
    email: Joi.string()
      .email({ minDomainSegments: 2 })
      .required()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please enter a valid email address',
      }),
    password: Joi.string()
      .min(8)
      .pattern(/[A-Z]/, 'uppercase')
      .pattern(/[a-z]/, 'lowercase')
      .pattern(/[0-9]/, 'number')
      .pattern(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, 'special character')
      .required()
      .messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 8 characters long',
        'string.pattern.name': 'Password must contain at least one {#name}',
      }),
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: '',
      }));
    }
    // error = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate using Joi
    const { error, value } = schema.validate(formData, {
      abortEarly: false,
    });

    if (error) {
      // If validation fails, set errors
      const newErrors = {};
      error.details.forEach((err) => {
        newErrors[err.path[0]] = err.message;
      });
      setErrors(newErrors);
    } else {
      // If validation passes, reset errors and log data
      setErrors({});
      console.log('Form data submitted successfully:', value);
      dispatch(registerUser({value, redirectToLogin}));
      // Reset form
      setFormData({
        username: '',
        email: '',
        password: '',
      });
      alert('Registration successful! Check console for details.');
    }
  };

  return (
    <div className="register-container">
      <h1>Register Page</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} className="register-form">
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            className={errors.username ? 'input-error' : ''}
            placeholder="Enter username"
          />
          {errors.username && (
            <span className="error-message">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? 'input-error' : ''}
            placeholder="Enter email"
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className={errors.password ? 'input-error' : ''}
            placeholder="Min 8 chars (uppercase, lowercase, number, special char)"
          />
          <div className="password-requirements">
            <strong>Strong password requires:</strong>
            <ul>
              <li className={passwordStrength.minLength ? 'met' : ''}>
                <span className="requirement-icon">
                  {passwordStrength.minLength ? '✓' : '○'}
                </span>
                At least 8 characters long
              </li>
              <li className={passwordStrength.hasUppercase ? 'met' : ''}>
                <span className="requirement-icon">
                  {passwordStrength.hasUppercase ? '✓' : '○'}
                </span>
                At least one uppercase letter (A-Z)
              </li>
              <li className={passwordStrength.hasLowercase ? 'met' : ''}>
                <span className="requirement-icon">
                  {passwordStrength.hasLowercase ? '✓' : '○'}
                </span>
                At least one lowercase letter (a-z)
              </li>
              <li className={passwordStrength.hasNumber ? 'met' : ''}>
                <span className="requirement-icon">
                  {passwordStrength.hasNumber ? '✓' : '○'}
                </span>
                At least one number (0-9)
              </li>
              <li className={passwordStrength.hasSpecialChar ? 'met' : ''}>
                <span className="requirement-icon">
                  {passwordStrength.hasSpecialChar ? '✓' : '○'}
                </span>
                At least one special character (!@#$%^&*)
              </li>
            </ul>
          </div>
          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
