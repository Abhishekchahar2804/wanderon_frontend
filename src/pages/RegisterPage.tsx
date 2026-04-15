import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../hooks/useAuth';

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await register(formData);
      await navigate('/dashboard');
    } catch (apiError: unknown) {
      const message =
        typeof apiError === 'object' &&
        apiError !== null &&
        'response' in apiError &&
        typeof apiError.response === 'object' &&
        apiError.response !== null &&
        'data' in apiError.response &&
        typeof apiError.response.data === 'object' &&
        apiError.response.data !== null &&
        'message' in apiError.response.data
          ? String(apiError.response.data.message)
          : 'Registration failed.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Register with a secure password and start a protected session."
      alternatePath="/login"
      alternateText="Already have an account? Sign in"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>Name</span>
          <input
            type="text"
            value={formData.name}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, name: event.target.value }))
            }
            placeholder="Aman Sharma"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={formData.email}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, email: event.target.value }))
            }
            placeholder="aman@example.com"
            required
          />
        </label>
        <label>
          <span>Password</span>
          <input
            type="password"
            value={formData.password}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, password: event.target.value }))
            }
            placeholder="Enter a strong password"
            required
          />
          <p className="field-hint">
            Password must be at least 8 characters and include one uppercase
            letter, one lowercase letter, and one number.
          </p>
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </AuthShell>
  );
};
