
import React, { useEffect, useState } from 'react'

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Avatar,
  CircularProgress
} from '@mui/material'

import {
  Movie,
  Visibility,
  Favorite,
  Star,
  Add,
  CalendarMonth,
  TrendingUp,
  PlayCircle
} from '@mui/icons-material'

import { Link } from 'react-router-dom'

import { getAllMoviesAPI } from '../services/apiServices'


function Dashboard() {

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)


  // Fetch movies from JSON Server

  const fetchMovies = async () => {

    try {

      setLoading(true)

      const response = await getAllMoviesAPI()

      setMovies(response.data)

    } catch (error) {

      console.error('Dashboard movie fetch error:', error)

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    fetchMovies()

  }, [])


  // Calculate movie statistics

  const totalMovies = movies.length

  const watchedMovies = movies.filter(
    movie => movie.status?.toLowerCase() === 'watched'
  ).length

  const watchlistMovies = movies.filter(
    movie => {
      const status = movie.status?.toLowerCase()

      return (
        status === 'watchlist' ||
        status === 'plan to watch' ||
        status === 'to watch'
      )
    }
  ).length


  // Average rating

  const ratedMovies = movies.filter(
    movie => Number(movie.rating) > 0
  )

  const averageRating = ratedMovies.length > 0
    ? (
        ratedMovies.reduce(
          (total, movie) => total + Number(movie.rating),
          0
        ) / ratedMovies.length
      ).toFixed(1)
    : '0'


  // Watched percentage

  const watchedPercentage = totalMovies > 0
    ? Math.round((watchedMovies / totalMovies) * 100)
    : 0


  // Statistics cards

  const stats = [

    {
      title: 'Total Movies',
      value: totalMovies,
      icon: <Movie />,
      color: '#a78bfa',
      change: 'Movies in collection'
    },

    {
      title: 'Watched Movies',
      value: watchedMovies,
      icon: <Visibility />,
      color: '#38bdf8',
      change: `${watchedPercentage}% completed`
    },

    {
      title: 'My Watchlist',
      value: watchlistMovies,
      icon: <Favorite />,
      color: '#fb7185',
      change: 'Ready to watch'
    },

    {
      title: 'Average Rating',
      value: averageRating,
      icon: <Star />,
      color: '#fbbf24',
      change: 'Out of 5 stars'
    }

  ]


  return (

    <Box sx={{
      bgcolor: '#0b0b1a',
      minHeight: '100vh',
      color: 'white',
      p: { xs: 1, sm: 2 }
    }}>


      {/* HEADER */}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        mb={4}
      >

        <Box>

          <Typography variant="h4" fontWeight="bold">
            Dashboard
          </Typography>

          <Typography color="#aaa" mt={1}>
            Welcome back! Here's your movie activity overview.
          </Typography>

        </Box>

      </Stack>


      {/* LOADING */}

      {loading ? (

        <Box sx={{
          display: 'flex',
          justifyContent: 'center',
          py: 5
        }}>

          <CircularProgress color="secondary" />

        </Box>

      ) : (

        <>

          {/* STAT CARDS */}

          <Grid container spacing={3} mb={4}>

            {stats.map((item) => (

              <Grid item xs={12} sm={6} lg={3} key={item.title}>

                <Card sx={{
                  bgcolor: '#19192f',
                  color: 'white',
                  border: '1px solid #30294c',
                  borderRadius: 3,
                  height: '100%'
                }}>

                  <CardContent>

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                    >

                      <Box>

                        <Typography color="#aaa" variant="body2">
                          {item.title}
                        </Typography>

                        <Typography
                          variant="h4"
                          fontWeight="bold"
                          mt={1}
                        >
                          {item.value}
                        </Typography>

                      </Box>


                      <Avatar sx={{
                        bgcolor: `${item.color}20`,
                        color: item.color,
                        width: 50,
                        height: 50
                      }}>

                        {item.icon}

                      </Avatar>

                    </Stack>


                    <Typography
                      variant="caption"
                      sx={{
                        color: item.color,
                        display: 'block',
                        mt: 2
                      }}
                    >

                      <TrendingUp sx={{
                        fontSize: 14,
                        verticalAlign: 'middle',
                        mr: 0.5
                      }} />

                      {item.change}

                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

            ))}

          </Grid>


          {/* MOVIE OVERVIEW */}

          <Card sx={{
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            border: '1px solid #30294c',
            mb: 4,
            mt:2
          }}>

            <CardContent>

              <Typography variant="h6" fontWeight="bold" mb={3}>
                Movie Overview
              </Typography>


              <Stack
                direction="row"
                justifyContent="space-between"
                mb={1}
              >

                <Typography color="#aaa">
                  Watched Movies
                </Typography>

                <Typography fontWeight="bold">
                  {watchedMovies} / {totalMovies}
                </Typography>

              </Stack>


              <Box sx={{
                bgcolor: '#30294c',
                height: 10,
                borderRadius: 5,
                overflow: 'hidden'
              }}>

                <Box sx={{
                  width: `${watchedPercentage}%`,
                  height: '100%',
                  bgcolor: '#8b5cf6',
                  borderRadius: 5,
                  transition: 'width 0.5s'
                }} />

              </Box>


              <Typography
                color="#aaa"
                variant="body2"
                mt={1}
              >

                {watchedPercentage}% of your movie collection watched

              </Typography>

            </CardContent>

          </Card>


          {/* QUICK ACTIONS */}

          <Card sx={{
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            border: '1px solid #30294c',
            mb: 4,
            mt: 4
          }}>

            <CardContent>

              <Typography variant="h6" fontWeight="bold" mb={2}>
                Quick Actions
              </Typography>


              <Stack
                direction="row"
                flexWrap="wrap"
                gap={2}
              >

                <Button
                  component={Link}
                  to="/add-movie"
                  variant="outlined"
                  startIcon={<Add />}
                  sx={{
                    color: '#b69aff',
                    borderColor: '#8b5cf6'
                  }}
                >
                  Add New Movie
                </Button>


                <Button
                  component={Link}
                  to="/movies"
                  variant="outlined"
                  startIcon={<Movie />}
                  sx={{
                    color: '#b69aff',
                    borderColor: '#8b5cf6'
                  }}
                >
                  View Movies
                </Button>


                <Button
                  component={Link}
                  to="/watchlist"
                  variant="outlined"
                  startIcon={<Favorite />}
                  sx={{
                    color: '#b69aff',
                    borderColor: '#8b5cf6'
                  }}
                >
                  My Watchlist
                </Button>


                <Button
                  component={Link}
                  to="/calendar"
                  variant="outlined"
                  startIcon={<CalendarMonth />}
                  sx={{
                    color: '#b69aff',
                    borderColor: '#8b5cf6'
                  }}
                >
                  Calendar
                </Button>

              </Stack>

            </CardContent>

          </Card>


          {/* BOTTOM BANNER */}

          <Card sx={{
            mt: 4,
            bgcolor: '#241641',
            color: 'white',
            borderRadius: 3
          }}>

            <CardContent sx={{ p: 3 }}>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
              >

                <Box>

                  <Typography variant="h5" fontWeight="bold">
                    Your Next Movie Awaits!
                  </Typography>

                  <Typography color="#c4b5fd" mt={1}>
                    Explore your watchlist and discover something new.
                  </Typography>

                </Box>


                <Button
                  component={Link}
                  to="/watchlist"
                  variant="contained"
                  startIcon={<PlayCircle />}
                  sx={{
                    bgcolor: '#8b5cf6',
                    '&:hover': {
                      bgcolor: '#7040db'
                    }
                  }}
                >
                  Explore Watchlist
                </Button>

              </Stack>

            </CardContent>

          </Card>

        </>

      )}

    </Box>

  )

}

export default Dashboard
