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
  const [urlMap, setUrlMap] = useState({});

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

  const generateShortcode = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validRows = rows.filter((row) => validateUrl(row.longUrl));
    if (validRows.length === 0) {
      alert('Please enter at least one valid URL');
      return;
    }

    const newResults = [];
    const newMap = { ...urlMap };

    for (const row of validRows) {
      const shortcode = row.shortcode || generateShortcode();
      const shortUrl = `https://fake.ly/${shortcode}`;

      newMap[shortcode] = row.longUrl;

      newResults.push({
        original: row.longUrl,
        short: shortUrl,
        shortcode,
      });
    }

    setUrlMap(newMap);
    setShortenedResults(newResults);
  };

  const handleRedirect = (code) => {
    const target = urlMap[code];
    if (target) {
      window.open(target, '_blank');
    } else {
      alert('URL not found!');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener (Frontend Only)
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
                      <span
                        style={{ color: 'blue', cursor: 'pointer', textDecoration: 'underline' }}
                        onClick={() => handleRedirect(result.shortcode)}
                      >
                        {result.short}
                      </span>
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
