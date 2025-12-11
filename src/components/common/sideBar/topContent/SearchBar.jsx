import { Box, TextField } from "@mui/material";
import SearchIcon from "../../../../assets/icons/SearchIcon";

const SearchBar = () => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        bgcolor: "#F9FBFE",
        borderRadius: "5px",
        height: "40px",
        px: 1,
      }}
    >
      <SearchIcon sx={{ color: "gray" }} />
      <TextField
        fullWidth
        placeholder="Search in messages"
        variant="outlined"
        sx={{ "& fieldset": { border: "none" }, fontFamily: "Poppins" }}
      />
    </Box>
  );
};

export default SearchBar;
