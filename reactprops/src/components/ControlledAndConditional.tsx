import React, { useState, useRef, useEffect } from 'react';

/**
 * CONTROLLED COMPONENTS: Complete form with validation
 * Demonstrates proper handling of controlled inputs with edge cases
 */
interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number | '';
  terms: boolean;
  role: string;
  bio: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  age?: string;
  terms?: string;
}

export const ControlledForm = () => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    terms: false,
    role: 'user',
    bio: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Edge Case: Debounced validation for email
  const emailTimeoutRef = useRef<number | null>(null);

  // Edge Case: Generic handler for all input types
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    // Edge Case: Handle different input types
    const newValue = type === 'checkbox' 
      ? (e.target as HTMLInputElement).checked
      : type === 'number' 
        ? value === '' ? '' : Number(value)
        : value;

    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Edge Case: Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }

    // Edge Case: Debounced email validation
    if (name === 'email') {
      if (emailTimeoutRef.current) {
        clearTimeout(emailTimeoutRef.current);
      }
      emailTimeoutRef.current = window.setTimeout(() => {
        validateEmail(value);
      }, 500);
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      setErrors(prev => ({ ...prev, email: 'Invalid email format' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // Username validation
    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 18 || formData.age > 120) {
      newErrors.age = 'Age must be between 18 and 120';
    }

    // Terms validation
    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPassword: true,
      age: true,
      terms: true
    });

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    
    // Edge Case: Simulate async submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form submitted:', formData);
      setSubmitSuccess(true);
      
      // Reset form
      setTimeout(() => {
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
          age: '',
          terms: false,
          role: 'user',
          bio: ''
        });
        setTouched({});
        setSubmitSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Edge Case: Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (emailTimeoutRef.current) {
        clearTimeout(emailTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div style={{ border: '2px solid blue', padding: '20px', margin: '10px', maxWidth: '500px' }}>
      <h3>Controlled Form with Validation</h3>
      
      {submitSuccess && (
        <div style={{ background: '#d4edda', padding: '10px', marginBottom: '10px', borderRadius: '4px' }}>
          Form submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Text Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Username *
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            onBlur={() => handleBlur('username')}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              border: touched.username && errors.username ? '2px solid red' : '1px solid #ccc'
            }}
          />
          {touched.username && errors.username && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.username}</span>
          )}
        </div>

        {/* Email Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={() => handleBlur('email')}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              border: touched.email && errors.email ? '2px solid red' : '1px solid #ccc'
            }}
          />
          {touched.email && errors.email && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>
          )}
        </div>

        {/* Password Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Password *
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={() => handleBlur('password')}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              border: touched.password && errors.password ? '2px solid red' : '1px solid #ccc'
            }}
          />
          {touched.password && errors.password && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.password}</span>
          )}
        </div>

        {/* Confirm Password Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Confirm Password *
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={() => handleBlur('confirmPassword')}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              border: touched.confirmPassword && errors.confirmPassword ? '2px solid red' : '1px solid #ccc'
            }}
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.confirmPassword}</span>
          )}
        </div>

        {/* Number Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Age *
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            onBlur={() => handleBlur('age')}
            min="18"
            max="120"
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              border: touched.age && errors.age ? '2px solid red' : '1px solid #ccc'
            }}
          />
          {touched.age && errors.age && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.age}</span>
          )}
        </div>

        {/* Select Input */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Role
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box'
            }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="guest">Guest</option>
          </select>
        </div>

        {/* Textarea */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Bio
          </label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            style={{
              width: '100%',
              padding: '8px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Checkbox */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center' }}>
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              style={{ marginRight: '8px' }}
            />
            I accept the terms and conditions *
          </label>
          {touched.terms && errors.terms && (
            <span style={{ color: 'red', fontSize: '12px' }}>{errors.terms}</span>
          )}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{
            padding: '10px 20px',
            backgroundColor: isSubmitting ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      <div style={{ marginTop: '20px', fontSize: '12px', background: '#f5f5f5', padding: '10px' }}>
        <h4>Form State:</h4>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

/**
 * CONDITIONAL RENDERING: Complex scenarios
 */
interface User {
  name: string;
  role: 'admin' | 'user' | 'guest';
  isVerified: boolean;
}

export const ConditionalRenderingDemo = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const loadUser = (role: 'admin' | 'user' | 'guest') => {
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      // Edge Case: Simulate random success/failure
      if (Math.random() > 0.2) {
        setUser({
          name: `${role.charAt(0).toUpperCase() + role.slice(1)} User`,
          role,
          isVerified: Math.random() > 0.5
        });
      } else {
        setError('Failed to load user');
      }
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    setShowDetails(false);
  };

  return (
    <div style={{ border: '2px solid green', padding: '20px', margin: '10px' }}>
      <h3>Conditional Rendering Patterns</h3>

      {/* Edge Case 1: Loading State */}
      {isLoading && (
        <div style={{ padding: '20px', textAlign: 'center', background: '#f0f0f0' }}>
          Loading user...
        </div>
      )}

      {/* Edge Case 2: Error State */}
      {error && (
        <div style={{ padding: '10px', background: '#f8d7da', color: '#721c24', marginBottom: '10px' }}>
          Error: {error}
        </div>
      )}

      {/* Edge Case 3: Null/Undefined State */}
      {!isLoading && !user && !error && (
        <div>
          <p>No user logged in</p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => loadUser('admin')}>Load Admin</button>
            <button onClick={() => loadUser('user')}>Load User</button>
            <button onClick={() => loadUser('guest')}>Load Guest</button>
          </div>
        </div>
      )}

      {/* Edge Case 4: Multiple Conditional Branches */}
      {!isLoading && user && (
        <div>
          <h4>Welcome, {user.name}!</h4>
          
          {/* Edge Case 5: Role-based rendering */}
          {user.role === 'admin' && (
            <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0' }}>
              👑 Admin Access: You have full privileges
            </div>
          )}
          
          {user.role === 'user' && (
            <div style={{ background: '#cce5ff', padding: '10px', margin: '10px 0' }}>
              👤 User Access: Standard privileges
            </div>
          )}
          
          {user.role === 'guest' && (
            <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0' }}>
              🔒 Guest Access: Limited privileges
            </div>
          )}

          {/* Edge Case 6: Nested Conditions */}
          {user.isVerified ? (
            <div style={{ color: 'green' }}>✓ Account Verified</div>
          ) : (
            <div style={{ color: 'orange' }}>⚠ Account Not Verified</div>
          )}

          {/* Edge Case 7: Toggle Visibility */}
          <div style={{ marginTop: '10px' }}>
            <button onClick={() => setShowDetails(!showDetails)}>
              {showDetails ? 'Hide' : 'Show'} Details
            </button>
            
            {showDetails && (
              <div style={{ marginTop: '10px', padding: '10px', background: '#f5f5f5' }}>
                <h5>User Details:</h5>
                <p>Name: {user.name}</p>
                <p>Role: {user.role}</p>
                <p>Verified: {user.isVerified ? 'Yes' : 'No'}</p>
                
                {/* Edge Case 8: Conditional list rendering */}
                {user.role === 'admin' && (
                  <div>
                    <h6>Admin Actions:</h6>
                    <ul>
                      <li>Manage Users</li>
                      <li>View Reports</li>
                      <li>System Settings</li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <button onClick={logout} style={{ marginTop: '10px' }}>Logout</button>
        </div>
      )}

      {/* Edge Case 9: Short-circuit evaluation */}
      <div style={{ marginTop: '20px', fontSize: '12px' }}>
        {user && user.isVerified && (
          <p>This message only shows for verified users</p>
        )}
      </div>

      {/* Edge Case 10: Ternary with null */}
      <div>
        {user ? (
          <p style={{ fontSize: '12px' }}>Current user: {user.name}</p>
        ) : null}
      </div>
    </div>
  );
};

/**
 * UNCONTROLLED COMPONENT: For comparison
 */
export const UncontrolledFormDemo = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [submittedData, setSubmittedData] = useState<{ name: string; email: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Edge Case: Access DOM values directly
    const name = nameRef.current?.value || '';
    const email = emailRef.current?.value || '';
    
    setSubmittedData({ name, email });
  };

  return (
    <div style={{ border: '2px solid orange', padding: '20px', margin: '10px' }}>
      <h3>Uncontrolled Form (Using Refs)</h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Name:</label>
          <input 
            ref={nameRef} 
            type="text" 
            defaultValue="John Doe"
            style={{ padding: '5px', width: '100%', boxSizing: 'border-box' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
          <input 
            ref={emailRef} 
            type="email" 
            defaultValue="john@example.com"
            style={{ padding: '5px', width: '100%', boxSizing: 'border-box' }}
          />
        </div>
        
        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div style={{ marginTop: '10px', padding: '10px', background: '#f5f5f5' }}>
          <h4>Submitted:</h4>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
        </div>
      )}
    </div>
  );
};
