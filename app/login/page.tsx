'use client';

import { useState } from "react"

import { useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { loginAction } from '../actions/login-action';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { execute: loginExecute, isPending } = useAction(
    loginAction,
    {
      onError: error => {
        console.log(error)
      },
      onSuccess: () => {
        router.push('/dashboard')
      },
    },
  );


  const handleSubmit = () => {
    loginExecute({
      email,
      password
    })
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Login</h1>

        <form style={styles.form}>
          <div style={styles.inputGroup}>
            <label htmlFor="email" style={styles.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label htmlFor="password" style={styles.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123"
              required
              style={styles.input}
            />
          </div>


          <button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            style={{
              ...styles.button,
              opacity: isPending ? 0.7 : 1,
            }}
          >
            {isPending ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={styles.hint}>
          Test credentials: test@example.com / password123
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
  },
  title: {
    margin: '0 0 24px 0',
    fontSize: '24px',
    fontWeight: 600,
    textAlign: 'center',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#555',
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
    outline: 'none',
  },
  button: {
    padding: '12px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    marginTop: '8px',
  },
  error: {
    color: '#e00',
    fontSize: '14px',
    margin: 0,
  },
  hint: {
    marginTop: '16px',
    fontSize: '12px',
    color: '#888',
    textAlign: 'center',
  },
};
