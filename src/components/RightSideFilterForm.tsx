import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function RightSideFilterForm() {
  return (
    <Box sx={{ maxWidth: 440, width: "100%", mt: "75px"}}>
      <Typography sx={{ color: "text.secondary", fontSize: "0.9rem", }}>Filter by</Typography>

      <Box sx={{ display: "grid", gap: 1 }}>
        {/* Control Number */}
        <Typography
          component="label"
          htmlFor="control-number"
          sx={{
            fontWeight: 600,
            fontSize: "0.9rem",
            color: "text.primary",
            mb: 0.5,
          }}
        >
          Control number
        </Typography>
        <TextField
        placeholder="xxxxxxx"
          id="control-number"
          aria-label="Control number"
          fullWidth
          variant="outlined"
          InputLabelProps={{ shrink: true, style: { display: "none" } }} // ✅ hide label
          InputProps={{
            sx: {
              borderRadius: 3, // 3 = 12px (matches your theme)
              height: 48, // makes input taller if needed
            },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton className="icon-search" size="small">
                  <SearchIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Or */}
        <Typography
          sx={{
            fontSize: "0.75rem",
            color: "text.secondary",
            pl: 0.5,
            textTransform: "capitalize",
          }}
        >
          or
        </Typography>

        {/* Policyholder Number */}
        <Typography
          component="label"
          htmlFor="control-number"
          sx={{
            fontWeight: 600,
            fontSize: "0.9rem",
            color: "text.primary",
            mb: 0.5,
          }}
        >
          Policyholder number
        </Typography>
        <TextField
          placeholder="xxxxxxx"
          id="policyholder-number"
          aria-label="Policyholder number"
          fullWidth
          variant="outlined"
          label="" // ✅ disable label
          InputLabelProps={{ shrink: true, style: { display: "none" } }} // ✅ hide label
          InputProps={{
            sx: {
              borderRadius: 3, // 3 = 12px (matches your theme)
              height: 48, // makes input taller if needed
            },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton className="icon-search" size="small">
                  <SearchIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Divider sx={{ my: 1 }} />

        {/* Product Type Radio Group */}
        <Box>
          <Typography
            variant="caption"
            sx={{ mb: 0.5, display: "block", fontWeight: 500 }}
          >
            Product types
          </Typography>

          <RadioGroup defaultValue="all">
            <FormControlLabel
              value="all"
              control={<Radio size="small" />}
              label="All"
            />
            <FormControlLabel
              value="medical"
              control={<Radio size="small" />}
              label="Medical"
            />
            <FormControlLabel
              value="dental"
              control={<Radio size="small" />}
              label="Dental"
            />
          </RadioGroup>
        </Box>

        <Divider />

        {/* Clear Filters */}
        <Button
          variant="text"
          sx={{
            width: "fit-content",
            justifyContent: "flex-start", // <-- left-aligns content
            p: 0, // optional: removes extra padding
          }}
        >
          Clear filters
        </Button>
      </Box>
    </Box>
  );
}
