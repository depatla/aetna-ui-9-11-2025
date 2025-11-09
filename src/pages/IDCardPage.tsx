import { Box, Container } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useState } from "react";
import IDCardHeader from "../components/IDCardHeader";
import MyConfigurations from "../components/MyConfigurations";
import RightSideFilterForm from "../components/RightSideFilterForm";
import CommonPagination from "../components/CommonPagination";
import ApprovedConfigurations from "../components/ApprovedConfigurations";

export default function IDCardPage() {
  const [page, setPage] = useState(1);

  return (
    <Box
      sx={{
        bgcolor: "#F9FAFB",
        minHeight: "100vh",
        py: 4,
        minWidth: "100%",
        backgroundColor: "#f6f2f2ff",
      }}
    >
      {/* full width header */}
      <Box
        sx={{
          width: "100%",
          bgcolor: "#ffffff",
          p: 3,
          mb: 4,
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
        }}
      >
        <IDCardHeader />
      </Box>
      <Container
        sx={{ 
          px: 4,
        }}
      >
        {/* content wrapper */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "1440px",
            mx: "auto",
            px: 4,
          }}
        >
          <Grid container spacing={6} alignItems="flex-start">
            {/* LEFT SIDE - cards */}
            <Grid
              size={{ xs: 12, md: 9 }}
              sx={{ display: "flex", flexDirection: "column" }} // Use sx for layout props to avoid type issues if any
            >
              <MyConfigurations />
              <CommonPagination page={page} totalPages={5} onChange={setPage} />
            </Grid>

            {/* RIGHT SIDE - filters */}
            <Grid
              size={{ xs: 12, md: 3 }}
              sx={{ display: "flex", flexDirection: "column" }}
            >
              <RightSideFilterForm />
            </Grid>
          </Grid>
        </Box>
      </Container>
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          p: 4,
          mt: 6,
          boxShadow: "0px 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        <ApprovedConfigurations />
      </Box>
    </Box>
  );
}
