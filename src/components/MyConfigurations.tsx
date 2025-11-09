import { Box, Typography, Link } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ConfigCard from "./ConfigCard";

export default function MyConfigurations() {
  const rows = [
    {
      status: "Pending",
      company: "Ford Motor Co",
      plan: "Open Choice PPO Medical",
      policyId: "PMH0355166",
      approvalRequired: true,
      age: "2 days old",
      resolutionDate: "11/03/2025",
      lastUpdated: "11/03/2025",
      previewCount: 11,
    },
    {
      status: "Pending",
      company: "Ford Motor Co",
      plan: "Open Choice PPO Dental",
      policyId: "PMH0355124",
      approvalRequired: true,
      age: "3 days old",
      resolutionDate: "11/02/2025",
      lastUpdated: "11/02/2025",
      previewCount: 8,
    },
    {
      status: "Pending",
      company: "LMI Co",
      plan: "Open Choice PPO Dental",
      policyId: "PMH0355224",
      approvalRequired: true,
      age: "1 day old",
      resolutionDate: "10/23/2025",
      lastUpdated: "10/23/2025",
      previewCount: 6,
    },
  ];

  return (
    <Box sx={{ width: "100%" }}>

      {/* Title */}
      <Typography
        sx={{ fontWeight: 700, fontSize: "1.5rem", mb: 1 }}
      >
        My configurations
      </Typography>

      {/* Row: showing count + sort dropdown */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <Typography
          sx={{ fontSize: "0.8rem", color: "text.secondary" }}
        >
          Showing {rows.length} of 8 configurations
        </Typography>

        <Link
          underline="hover"
          color="primary"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            fontSize: "0.8rem",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Sort by: Newest to oldest
          <ArrowDropDownIcon sx={{ fontSize: 18 }} />
        </Link>
      </Box>

      {/* Cards */}
      <Box sx={{ display: "grid", gap: 2 }}>
        {rows.map((r, i) => (
          <ConfigCard key={i} {...r} />
        ))}
      </Box>
    </Box>
  );
}
