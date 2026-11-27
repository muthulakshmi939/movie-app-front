
import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  Stack,
  CircularProgress,
  Divider
} from '@mui/material'

import {
  PictureAsPdf,
  Delete,
  Download,
  Movie,
  Assessment
} from '@mui/icons-material'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

import {
  viewDownloadsAPI,
  deleteDownloadsAPI
} from '../services/apiServices'

function DownloadPage() {

  const [downloads, setDownloads] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchDownloads = async () => {
    try {
      const response = await viewDownloadsAPI()
      setDownloads(response.data || [])
    } catch (error) {
      console.log('Download error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDownloads()
  }, [])

  // Delete download history
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this download history?'
    )

    if (!confirmDelete) return

    try {
      await deleteDownloadsAPI(id)

      setDownloads(prev =>
        prev.filter(item => String(item.id) !== String(id))
      )
    } catch (error) {
      console.log(error)
      alert('Unable to delete history')
    }
  }

  // Statistics
  const totalDownloads = downloads.length

  const totalReviews = downloads.reduce(
    (total, item) => total + (Number(item.totalReviews) || 0),
    0
  )

  const chartData = downloads.map((item, index) => ({
    name: item.fileName || `Download ${index + 1}`,
    value: Number(item.totalReviews) || 0
  })).filter(item => item.value > 0)

  const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ec4899']

  return (
    <Box sx={{
      p: 3,
      minHeight: '100vh',
      bgcolor: '#0b0b1a',
      color: 'white'
    }}>

      {/* Heading */}
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Downloads
      </Typography>

      <Typography color="gray" mb={3}>
        Manage your downloaded movie reviews
      </Typography>

      {/* Statistics */}
      <Grid container spacing={3} mb={3}>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper sx={{
            p: 3,
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            mt:3
          }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Download sx={{ fontSize: 40, color: '#a78bfa' }} />

              <Box>
                <Typography color="gray">
                  Total Downloads
                </Typography>

                <Typography variant="h4" fontWeight="bold">
                  {totalDownloads}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper sx={{
            p: 3,
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            mt:3
          }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Movie sx={{ fontSize: 40, color: '#06b6d4' }} />

              <Box>
                <Typography color="gray">
                  Total Reviews Downloaded
                </Typography>

                <Typography variant="h4" fontWeight="bold">
                  {totalReviews}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

      </Grid>

      {/* Chart */}
      <Grid container spacing={3} mb={3}>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={{
            p: 3,
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            height: 320,
            mt:2
          }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Download Statistics
            </Typography>

            {chartData.length === 0 ? (
              <Typography color="gray" textAlign="center" mt={8}>
                No download data available
              </Typography>
            ) : (
              <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    label
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Paper>
        </Grid>

        {/* Download Information */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper sx={{
            p: 3,
            bgcolor: '#19192f',
            color: 'white',
            borderRadius: 3,
            height: 320,
            mt:2
          }}>
            <Stack direction="row" spacing={1} alignItems="center" mb={2}>
              <Assessment sx={{ color: '#a78bfa' }} />

              <Typography variant="h6" fontWeight="bold">
                Download Summary
              </Typography>
            </Stack>

            <Divider sx={{ borderColor: '#393952', mb: 2 }} />

            <Typography color="gray" mb={1}>
              Total PDF files downloaded
            </Typography>

            <Typography variant="h3" fontWeight="bold" mb={3}>
              {totalDownloads}
            </Typography>

            <Typography color="gray" mb={1}>
              Total movie reviews exported
            </Typography>

            <Typography variant="h3" fontWeight="bold">
              {totalReviews}
            </Typography>
          </Paper>
        </Grid>

      </Grid>

      {/* Download History */}
      <Paper sx={{
        p: 3,
        bgcolor: '#19192f',
        color: 'white',
        borderRadius: 3,
        mt:2
      }}>

        <Typography variant="h6" fontWeight="bold" mb={2}>
          Download History
        </Typography>

        <Divider sx={{ borderColor: '#393952', mb: 2 }} />

        {loading ? (
          <Box textAlign="center" p={3}>
            <CircularProgress sx={{ color: '#8b5cf6' }} />
          </Box>
        ) : downloads.length === 0 ? (
          <Typography color="gray" textAlign="center" p={3}>
            No download history found.
          </Typography>
        ) : (
          downloads.map(item => (
            <Box key={item.id} sx={{ mb: 2 }}>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
              >

                <Stack direction="row" spacing={2} alignItems="center">
                  <PictureAsPdf
                    sx={{ color: '#f87171', fontSize: 40 }}
                  />

                  <Box>
                    <Typography fontWeight="bold">
                      {item.fileName || 'Movie Reviews.pdf'}
                    </Typography>

                    <Typography variant="caption" color="gray">
                      Downloaded: {
                        item.downloadedAt
                          ? new Date(item.downloadedAt).toLocaleString()
                          : 'Date unavailable'
                      }
                    </Typography>

                    <Typography variant="caption" display="block" color="#a78bfa">
                      {item.totalReviews || 0} Reviews
                      {' • '}
                      Average Rating: {item.averageRating || 0}/5
                    </Typography>
                  </Box>
                </Stack>

                <IconButton
                  onClick={() => handleDelete(item.id)}
                  sx={{ color: '#f87171' }}
                >
                  <Delete />
                </IconButton>

              </Stack>

              <Divider sx={{ borderColor: '#393952', mt: 2 }} />

            </Box>
          ))
        )}

      </Paper>

    </Box>
  )
}

export default DownloadPage
