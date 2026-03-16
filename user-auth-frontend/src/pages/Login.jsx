import {  useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearAllErrors, clearFieldError } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';
import Joi from 'joi';
import '../styles/Login.css';

function Login() {
  const error = useSelector((state) => state.auth.error);
  const fieldErrors = useSelector((state) => state.auth.fieldErrors || {});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const redirect = () => {
    navigate('/dashboard');
  }
  const [errors, setErrors] = useState({});

  // Define Joi schema
  const schema = Joi.object({
    email: Joi.string()
      .email({ minDomainSegments: 2 })
      .required()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please enter a valid email address',
      }),
    password: Joi.string()
      .min(1)
      .required()
      .messages({
        'string.empty': 'Password is required',
      }),
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // Clear both client and server errors immediately when user starts typing
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: '',
    }));
    if (fieldErrors[name]) {
      dispatch(clearFieldError(name));
    }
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
      dispatch(clearAllErrors());
      console.log('Login form submitted successfully:', value);
      dispatch(loginUser({formData: value, redirect}));
      // Reset form
      setFormData({
        email: '',
        password: '',
      });
    }
  };

  return (
    <div className="login-container">
      <h1>Login Page</h1>
      {error && <p style={{color: "red"}}>{error}</p>}
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <div className="input-wrapper">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email || fieldErrors.email ? 'input-error' : ''}
              placeholder="Enter your email"
            />
            {(errors.email || fieldErrors.email) && (
              <span className="error-icon">⚠</span>
            )}
          </div>
          {(errors.email || fieldErrors.email) && (
            <span className="error-message">{errors.email || fieldErrors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <div className="input-wrapper">
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={errors.password || fieldErrors.password ? 'input-error' : ''}
              placeholder="Enter your password"
            />
            {(errors.password || fieldErrors.password) && (
              <span className="error-icon">⚠</span>
            )}
          </div>
          {(errors.password || fieldErrors.password) && (
            <span className="error-message">{errors.password || fieldErrors.password}</span>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
