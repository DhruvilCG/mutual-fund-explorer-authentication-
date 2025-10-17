'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TextField, Button, Container, Stack, Typography, Paper } from '@mui/material';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mounted, setMounted] = useState(false); // ensures client-only rendering
  const router = useRouter();

  useEffect(() => {
    setMounted(true); // only render after client mounts
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);

        // Redirect based on role
        if (data.user.role === 'admin') router.push('/admin');
        else if (data.user.role === 'seller') router.push('/seller');
        else if (data.user.role === 'user') router.push('/user');
        else if (data.user.role === 'company') router.push('/company');
        else router.push('/login');
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    }
  };

  if (!mounted) return null; // prevent hydration mismatch

  return (
    <Container
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f5f5f5',
      }}
    >
      <Paper sx={{ p: 5, width: '100%', maxWidth: 400, bgcolor: '#fff', borderRadius: 2, boxShadow: 5 }}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Typography variant="h4" textAlign="center">
              Login
            </Typography>

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />

            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />

            <Button type="submit" variant="contained" fullWidth>
              Login
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
