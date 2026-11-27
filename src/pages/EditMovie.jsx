
import React, { useEffect, useState } from 'react'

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
  Rating,
  CircularProgress
} from '@mui/material'

import {
  Movie,
  Save,
  ArrowBack
} from '@mui/icons-material'

import { useNavigate, useParams } from 'react-router-dom'

import {
  getMovieAPI,
  updateMovieAPI
} from '../services/apiServices'


function EditMovie() {

  const navigate = useNavigate()
  const { id } = useParams()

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

  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)


  // Fetch existing movie details

  const fetchMovie = async () => {

    try {

      setLoading(true)

      const response = await getMovieAPI(id)

      setMovieDetails({
        title: response.data.title || '',
        genre: response.data.genre || '',
        year: response.data.year || '',
        rating: Number(response.data.rating) || 0,
        status: response.data.status || 'Watchlist',
        review: response.data.review || '',
        watchDate: response.data.watchDate || '',
        image: response.data.image || ''
      })

    } catch (error) {

      console.error('Fetch movie error:', error)

      alert('Unable to load movie details')

      navigate('/movies')

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    fetchMovie()

  }, [id])


  // Handle input changes

  const handleChange = (e) => {

    const { name, value } = e.target

    setMovieDetails(prev => ({
      ...prev,
      [name]: value
    }))

  }


  // Handle rating

  const handleRatingChange = (event, newValue) => {

    setMovieDetails(prev => ({
      ...prev,
      rating: newValue
    }))

  }


  // Update movie

  const handleUpdateMovie = async (e) => {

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

      setUpdating(true)

      const updatedMovie = {
        ...movieDetails,
        year: movieDetails.year
          ? Number(movieDetails.year)
          : '',
        rating: Number(movieDetails.rating),
        watchDate:
          movieDetails.status === 'Watched'
            ? movieDetails.watchDate
            : ''
      }

      const response = await updateMovieAPI(id, updatedMovie)

      if (response.status === 200) {

        alert('Movie updated successfully!')

        navigate('/movies')

      }

    } catch (error) {

      console.error('Update movie error:', error)

      alert('Unable to update movie. Please try again.')

    } finally {

      setUpdating(false)

    }

  }


  if (loading) {

    return (

      <Box sx={{
        bgcolor: '#0b0b1a',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>

        <CircularProgress color="secondary" />

      </Box>

    )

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
          Edit Movie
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
                Update your movie collection details
              </Typography>

            </Box>

          </Stack>


          <Box component="form" onSubmit={handleUpdateMovie}>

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
                    startIcon={<Save />}
                    disabled={updating}
                    sx={{
                      bgcolor: '#8b5cf6',
                      py: 1.5,

                      '&:hover': {
                        bgcolor: '#7040db'
                      }
                    }}
                  >

                    {updating ? 'Updating Movie...' : 'Update Movie'}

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


export default EditMovie
