import { Box, Link, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2.5,
        px: 2,
        mt: 'auto',
        textAlign: 'center',
        backgroundColor: 'background.default'
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          opacity: 0.75
        }}
      >
        Based on{' '}
        <Link
          href="https://github.com/iib0011/omni-tools"
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{
            color: 'inherit',
            fontWeight: 600,
            '&:hover': {
              color: 'primary.main'
            }
          }}
        >
          OmniTools
        </Link>
      </Typography>
    </Box>
  );
}
