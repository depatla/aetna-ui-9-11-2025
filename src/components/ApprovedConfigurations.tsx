import { Box, Typography, TextField, Button, Container } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function ApprovedConfigurations() {
  return (
     <Container
        sx={{
          px: 4,
        }}
      >
      {/* Section Title */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
        Approved configurations
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          fontSize: "0.85rem",
          mb: 2,
        }}
      >
        Search for approved configurations by 7-digit plan approval number or by control number
      </Typography>

      {/* Search Row */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          maxWidth: 800,
        }}
      >
        <TextField
          fullWidth
          placeholder="XXXXXXX"
          variant="outlined"
          InputProps={{
            sx: { height: 46,  borderRadius:"0" },
          }}
        />

        <Button
          variant="contained"
          sx={{
            bgcolor: "#6A1B9A",
            px: 4,
            height: 46,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { bgcolor: "#5b1488" },
            borderRadius:"0"
          }}
          endIcon={<SearchIcon />}
        >
          Search
        </Button>
      </Box>
    </Container>
  );
}
