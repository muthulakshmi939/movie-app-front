
import React, { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Grid,
  Stack,
  Card,
  CardContent,
  CardMedia
} from '@mui/material'

import {
  ChevronLeft,
  ChevronRight,
  Add,
  Event
} from '@mui/icons-material'

import { useNavigate } from 'react-router-dom'
import { getAllMoviesAPI } from '../services/apiServices'

function Calender() {
  const navigate = useNavigate()

  const [movies, setMovies] = useState([])
  const [date, setDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  )

  useEffect(() => {
    getAllMoviesAPI()
      .then(res => setMovies(res.data))
      .catch(err => console.log(err))
  }, [])

  const year = date.getFullYear()
  const month = date.getMonth()

  const days = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()

  const formatDate = (day) => {
    const d = new Date(year, month, day)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dt = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${dt}`
  }

  const selectedMovies = movies.filter(
    movie => String(movie.watchDate || '').slice(0, 10) === selectedDate
  )

  const changeMonth = (value) => {
    setDate(new Date(year, month + value, 1))
  }

  return (
    <Box sx={{ p: 3, bgcolor: '#0b0b1a', minHeight: '100vh', color: 'white' }}>

      <Typography variant="h4" fontWeight="bold" mb={1}>
        Movie Calendar
      </Typography>

      <Typography color="gray" mb={3}>
        Manage your movie watching schedule
      </Typography>

      <Grid container spacing={3}>

        {/* LEFT - SMALL CALENDAR */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper sx={{ p: 2, bgcolor: '#19192f', color: 'white', borderRadius: 3 }}>

            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">
                {date.toLocaleString('default', { month: 'long' })} {year}
              </Typography>

              <Box>
                <IconButton onClick={() => changeMonth(-1)} sx={{ color: 'white' }}>
                  <ChevronLeft />
                </IconButton>

                <IconButton onClick={() => changeMonth(1)} sx={{ color: 'white' }}>
                  <ChevronRight />
                </IconButton>
              </Box>
            </Stack>

            <Box sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 1
            }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <Typography key={day} textAlign="center" color="#a78bfa" variant="caption">
                  {day}
                </Typography>
              ))}

              {Array.from({ length: firstDay }).map((_, i) => (
                <Box key={`empty-${i}`} />
              ))}

              {Array.from({ length: days }, (_, i) => i + 1).map(day => {
                const current = formatDate(day)
                const hasMovie = movies.some(
                  movie => String(movie.watchDate || '').slice(0, 10) === current
                )

                return (
                  <Box
                    key={day}
                    onClick={() => setSelectedDate(current)}
                    sx={{
                      textAlign: 'center',
                      p: 1.2,
                      borderRadius: 2,
                      cursor: 'pointer',
                      bgcolor: selectedDate === current ? '#8b5cf6' : '#252541',
                      '&:hover': { bgcolor: '#8b5cf6' }
                    }}
                  >
                    <Typography variant="body2">{day}</Typography>

                    {hasMovie && (
                      <Box sx={{
                        width: 5,
                        height: 5,
                        bgcolor: 'white',
                        borderRadius: '50%',
                        mx: 'auto',
                        mt: 0.5
                      }} />
                    )}
                  </Box>
                )
              })}
            </Box>

          </Paper>
        </Grid>

        {/* RIGHT SIDE */}
        <Grid size={{ xs: 12, md: 5 }}>

          {/* ADD MOVIE CARD */}
          <Paper sx={{ p: 3, bgcolor: '#19192f', color: 'white', borderRadius: 3, mb: 3 }}>
            <Event sx={{ fontSize: 35, color: '#a78bfa' }} />

            <Typography variant="h6" fontWeight="bold" mt={1}>
              Add Movie
            </Typography>

            <Typography color="gray" variant="body2" mb={2}>
              Add movies to your collection and schedule your watching date.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              startIcon={<Add />}
              onClick={() => navigate('/add-movie')}
              sx={{ bgcolor: '#8b5cf6' }}
            >
              Add Movie
            </Button>
          </Paper>

          {/* SELECTED DATE MOVIES */}
          <Paper sx={{ p: 3, bgcolor: '#19192f', color: 'white', borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Selected Date Movies
            </Typography>

            <Typography color="gray" variant="body2" mb={2}>
              {selectedDate}
            </Typography>

            {selectedMovies.length === 0 ? (
              <Typography color="gray">
                No movies scheduled for this date.
              </Typography>
            ) : (
              selectedMovies.map(movie => (
                <Card
                  key={movie.id}
                  sx={{
                    display: 'flex',
                    bgcolor: '#252541',
                    color: 'white',
                    mb: 2
                  }}
                >
                  <CardMedia
                    component="img"
                    image={movie.image || 'https://placehold.co/100x140?text=Movie'}
                    sx={{ width: 90 }}
                  />

                  <CardContent>
                    <Typography fontWeight="bold">
                      {movie.title}
                    </Typography>

                    <Typography variant="body2" color="gray">
                      {movie.genre} • {movie.year}
                    </Typography>

                    <Button
                      size="small"
                      onClick={() => navigate(`/view/${movie.id}`)}
                      sx={{ color: '#a78bfa' }}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </Paper>

        </Grid>
      </Grid>
    </Box>
  )
}

export default Calender
