// src/components/UrlShortenerForm.jsx

import React, { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';

const UrlShortenerForm = () => {
  const [rows, setRows] = useState([{ longUrl: '', expiry: '', shortcode: '' }]);
  const [shortenedResults, setShortenedResults] = useState([]);

  const handleInputChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const addRow = () => {
    setRows([...rows, { longUrl: '', expiry: '', shortcode: '' }]);
  };

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validRows = rows.filter((row) => validateUrl(row.longUrl));

    if (validRows.length === 0) {
      alert('Please enter at least one valid URL');
      return;
    }

    const results = [];

    for (const row of validRows) {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(row),
        });

        const data = await response.json();

        results.push({
          original: row.longUrl,
          short: `https://short.ly/${row.shortcode || 'auto123'}`,
        });
      } catch (error) {
        console.error('Error shortening URL:', error);
      }
    }

    setShortenedResults(results);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          {rows.map((row, index) => (
            <Grid container spacing={2} key={index} sx={{ mb: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Long URL"
                  variant="outlined"
                  fullWidth
                  required
                  value={row.longUrl}
                  onChange={(e) => handleInputChange(index, 'longUrl', e.target.value)}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextField
                  label="Expiry (mins)"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={row.expiry}
                  onChange={(e) => handleInputChange(index, 'expiry', e.target.value)}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextField
                  label="Custom Shortcode"
                  variant="outlined"
                  fullWidth
                  value={row.shortcode}
                  onChange={(e) => handleInputChange(index, 'shortcode', e.target.value)}
                />
              </Grid>
            </Grid>
          ))}

          <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
            <Button variant="outlined" onClick={addRow}>
              + Add Row
            </Button>
            <Button variant="contained" type="submit">
              Shorten URLs
            </Button>
          </Box>
        </Box>

        {shortenedResults.length > 0 && (
          <Box mt={4}>
            <Typography variant="h6" gutterBottom>
              Shortened URLs
            </Typography>
            <List>
              {shortenedResults.map((result, idx) => (
                <ListItem key={idx} divider>
                  <ListItemText
                    primary={`Original: ${result.original}`}
                    secondary={
                      <>
                        Short:{" "}
                        <a href={result.short} target="_blank" rel="noopener noreferrer">
                          {result.short}
                        </a>
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default UrlShortenerForm;
