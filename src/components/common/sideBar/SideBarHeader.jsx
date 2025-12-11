import { Box, Toolbar } from "@mui/material";

import HeaderTitle from "./topContent/HeaderTitle";
import SearchBar from "./topContent/SearchBar";

const SideBarHeader = () => {
  return (
    <Box>
      <Toolbar
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          mt: 2,
        }}
      >
        <HeaderTitle />
        <SearchBar />
      </Toolbar>
    </Box>
  );
};

export default SideBarHeader;
