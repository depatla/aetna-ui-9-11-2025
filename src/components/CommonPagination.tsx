import { Box, IconButton, Typography, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

type Props = { page: number; totalPages: number; onChange: (p: number) => void };

export default function CommonPagination({ page, totalPages, onChange }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "left",
        gap: 1.5,
        mt: 2,
        fontSize: "0.85rem",
        color: "text.secondary",
      }}
    >
      {/* Left Arrow */}
      <IconButton
        size="small"
        disableRipple
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        sx={{
          p: 0.4,
          color: page === 1 ? "#B0B0B0" : "text.primary",
        }}
      >
        <ArrowBackIcon sx={{ fontSize: 18, strokeWidth: 1, stroke: "currentColor" }} />
      </IconButton>

      {/* Page Box */}
      <Button
        variant="outlined"
        disableElevation
        endIcon={<ArrowDropDownIcon sx={{ fontSize: 18 }} />}
        sx={{
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.85rem",
          borderRadius: 1,
          px: 2,
          py: 0.3,
          height: 32,
          borderColor: "#D1D5DB",
          color: "text.primary",
        }}
      >
        Page {page}
      </Button>

      {/* Total Pages */}
      <Typography sx={{ fontSize: "0.8rem" }}>of {totalPages}</Typography>

      {/* Right Arrow */}
      <IconButton
        size="small"
        disableRipple
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        sx={{
          p: 0.4,
          color: page === totalPages ? "#B0B0B0" : "text.primary",
        }}
      >
        <ArrowForwardIcon sx={{ fontSize: 18, strokeWidth: 1, stroke: "currentColor" }} />
      </IconButton>
    </Box>
  );
}
