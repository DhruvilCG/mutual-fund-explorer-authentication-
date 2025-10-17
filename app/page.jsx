"use client";

import { Container, Typography, Button, Box, Card, CardContent, Stack } from "@mui/material";
import Link from "next/link";

export default function Home() {
  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" align="center" gutterBottom>
            🏦 Mutual Fund Portal
          </Typography>

          <Typography variant="body1" align="center" sx={{ mb: 4 }}>
            Manage investments, track funds, and grow your portfolio.
          </Typography>

          <Box display="flex" justifyContent="center">
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                href="/register"
              >
                Register
              </Button>

              <Button
                variant="outlined"
                color="primary"
                component={Link}
                href="/login"
              >
                Login
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
