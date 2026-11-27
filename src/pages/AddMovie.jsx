
import React, { useState } from 'react'

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  Rating
} from '@mui/material'

import {
  Movie,
  Add,
  ArrowBack
} from '@mui/icons-material'

import { useNavigate } from 'react-router-dom'

import { addMovieAPI } from '../services/apiServices'


function AddMovie() {

  const navigate = useNavigate()

  const [movieDetails, setMovieDetails] = useState({
    title: '',
    genre: '',
    year: '',
    rating: 0,
    status: 'Watchlist',
    review: '',
    watchDate: '',
    image: ''
  })

  const [loading, setLoading] = useState(false)


  // Handle input changes

  const handleChange = (e) => {

    const { name, value } = e.target

    setMovieDetails({
      ...movieDetails,
      [name]: value
    })

  }


  // Handle rating

  const handleRatingChange = (event, newValue) => {

    setMovieDetails({
      ...movieDetails,
      rating: newValue
    })

  }


  // Add movie

  const handleAddMovie = async (e) => {

    e.preventDefault()

    if (!movieDetails.title.trim()) {
      alert('Please enter movie title')
      return
    }

    if (!movieDetails.genre) {
      alert('Please select movie genre')
      return
    }

    if (
      movieDetails.status === 'Watched' &&
      !movieDetails.watchDate
    ) {
      alert('Please select watched date')
      return
    }

    try {

      setLoading(true)

      const response = await addMovieAPI({
        ...movieDetails,
        year: movieDetails.year
          ? Number(movieDetails.year)
          : '',
        rating: Number(movieDetails.rating)
      })

      if (response.status === 201 || response.status === 200) {

        alert('Movie added successfully!')

        navigate('/movies')

      }

    } catch (error) {

      console.error('Add movie error:', error)

      alert('Unable to add movie. Please try again.')

    } finally {

      setLoading(false)

    }

  }


  return (

    <Box sx={{
      bgcolor: '#0b0b1a',
      minHeight: '100vh',
      color: 'white',
      p: { xs: 2, sm: 3 }
    }}>


      {/* HEADER */}

      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        mb={3}
      >

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/movies')}
          sx={{ color: '#b69aff' }}
        >
          Back
        </Button>

        <Typography variant="h4" fontWeight="bold">
          Add Movie
        </Typography>

      </Stack>


      {/* FORM CARD */}

      <Card sx={{
        bgcolor: '#19192f',
        color: 'white',
        border: '1px solid #30294c',
        borderRadius: 3,
        maxWidth: 900,
        mx: 'auto'
      }}>

        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>

          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            mb={3}
          >

            <Movie sx={{
              fontSize: 40,
              color: '#a78bfa'
            }} />

            <Box>

              <Typography variant="h5" fontWeight="bold">
                Movie Details
              </Typography>

              <Typography color="#aaa">
                Add a movie to your personal collection
              </Typography>

            </Box>

          </Stack>


          <Box component="form" onSubmit={handleAddMovie}>

            <Grid container spacing={3}>


              {/* MOVIE TITLE */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  fullWidth
                  label="Movie Title"
                  name="title"
                  value={movieDetails.title}
                  onChange={handleChange}
                  required
                  sx={inputStyle}
                />

              </Grid>


              {/* GENRE */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  select
                  fullWidth
                  label="Genre"
                  name="genre"
                  value={movieDetails.genre}
                  onChange={handleChange}
                  required
                  sx={inputStyle}
                >

                  {[
                    'Action',
                    'Comedy',
                    'Drama',
                    'Romance',
                    'Horror',
                    'Thriller',
                    'Crime',
                    'Sci-Fi',
                    'Fantasy',
                    'Animation',
                    'Adventure',
                    'Mystery'
                  ].map((genre) => (

                    <MenuItem key={genre} value={genre}>
                      {genre}
                    </MenuItem>

                  ))}

                </TextField>

              </Grid>


              {/* RELEASE YEAR */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  fullWidth
                  label="Release Year"
                  name="year"
                  type="number"
                  value={movieDetails.year}
                  onChange={handleChange}
                  inputProps={{
                    min: 1900,
                    max: new Date().getFullYear() + 5
                  }}
                  sx={inputStyle}
                />

              </Grid>


              {/* STATUS */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  select
                  fullWidth
                  label="Movie Status"
                  name="status"
                  value={movieDetails.status}
                  onChange={handleChange}
                  sx={inputStyle}
                >

                  <MenuItem value="Watchlist">
                    Watchlist
                  </MenuItem>

                  <MenuItem value="Watched">
                    Watched
                  </MenuItem>

                </TextField>

              </Grid>


              {/* RATING */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <Box sx={{
                  height: 56,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>

                  <Typography color="#aaa" variant="body2" mb={0.5}>
                    My Rating
                  </Typography>

                  <Rating
                    value={Number(movieDetails.rating)}
                    onChange={handleRatingChange}
                    precision={0.5}
                    size="large"
                  />

                </Box>

              </Grid>


              {/* WATCH DATE */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  fullWidth
                  label="Watched Date"
                  name="watchDate"
                  type="date"
                  value={movieDetails.watchDate}
                  onChange={handleChange}
                  slotProps={{
                    inputLabel: {
                      shrink: true
                    }
                  }}
                  disabled={movieDetails.status !== 'Watched'}
                  sx={inputStyle}
                />

              </Grid>


              {/* POSTER IMAGE */}

              <Grid size={{ xs: 12, sm: 6 }}>

                <TextField
                  fullWidth
                  label="Movie Poster URL"
                  name="image"
                  value={movieDetails.image}
                  onChange={handleChange}
                  placeholder="https://example.com/movie-poster.jpg"
                  sx={inputStyle}
                />

              </Grid>


              {/* REVIEW */}

              <Grid size={{ xs: 12 }}>

                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="My Review"
                  name="review"
                  value={movieDetails.review}
                  onChange={handleChange}
                  placeholder="Write your movie review..."
                  sx={{
                    ...inputStyle,
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      alignItems: 'flex-start',

                      '& fieldset': {
                        borderColor: '#444'
                      },

                      '&:hover fieldset': {
                        borderColor: '#8b5cf6'
                      },

                      '&.Mui-focused fieldset': {
                        borderColor: '#8b5cf6'
                      }
                    }
                  }}
                />

              </Grid>


              {/* BUTTONS */}

              <Grid size={{ xs: 12 }}>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                >

                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Add />}
                    disabled={loading}
                    sx={{
                      bgcolor: '#8b5cf6',
                      py: 1.5,

                      '&:hover': {
                        bgcolor: '#7040db'
                      }
                    }}
                  >

                    {loading ? 'Adding Movie...' : 'Add Movie'}

                  </Button>


                  <Button
                    variant="outlined"
                    onClick={() => navigate('/movies')}
                    sx={{
                      color: '#b69aff',
                      borderColor: '#8b5cf6',
                      py: 1.5
                    }}
                  >

                    Cancel

                  </Button>

                </Stack>

              </Grid>

            </Grid>

          </Box>

        </CardContent>

      </Card>

    </Box>

  )

}


const inputStyle = {

  width: '100%',

  '& .MuiOutlinedInput-root': {
    height: 56,
    color: 'white',

    '& fieldset': {
      borderColor: '#444'
    },

    '&:hover fieldset': {
      borderColor: '#8b5cf6'
    },

    '&.Mui-focused fieldset': {
      borderColor: '#8b5cf6'
    }
  },

  '& .MuiInputLabel-root': {
    color: '#aaa'
  },

  '& .MuiSelect-icon': {
    color: 'white'
  },

  '& input::-webkit-calendar-picker-indicator': {
    filter: 'invert(1)'
  }

}


export default AddMovie
