import { useState } from "react";
import { Menu, MenuItem, IconButton, Tooltip, Divider } from "@mui/material";
import MenuIconForChat from "../../assets/icons/MenuIconForChat";

const menuItems = [
  { label: "View contact" },
  { label: "Add a shortcut to chat" },
  { label: "Mute Notifications" },
  { label: "Add to Favorite" },
  { label: "Archive Chat" },
  { label: "Close Chat" },
  { label: "Clear Chat" },
  { label: "Block User" },
  { label: "Delete Chat", delete: true },
];

export default function AccountMenuForChat() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  return (
    <>
      <Tooltip title="Account settings">
        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{ ml: 2 }}
        >
          <MenuIconForChat />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
              borderRadius: "13px",
              mt: 1.5,
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              "& .MuiAvatar-root": { width: 32, height: 32, ml: -0.5, mr: 1 },
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {menuItems.map((item, index) =>
          item === "divider" ? (
            <Divider key={index} />
          ) : (
            <MenuItem
              color="#3E4956"
              key={index}
              onClick={() => setAnchorEl(null)}
              sx={item.delete ? { color: "#FF4C6D" } : {}}
            >
              {item.label}
            </MenuItem>
          )
        )}
      </Menu>
    </>
  );
}
