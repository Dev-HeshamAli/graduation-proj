import { useState } from "react";
import {
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Divider,
  ListItemIcon,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import MenuIcon from "../../assets/icons/MenuIcon";
import StarIcon from "../../assets/icons/StarIcon";
import SettingIcon from "../../assets/icons/SettingIcon";
import SelectIcon from "../../assets/icons/SelectIcon";
import Logout from "../../assets/icons/Logout";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/users/actPostUsers/authSlice";

const menuItems = [
  // { icon: <Avatar />, label: "My account" },
  "divider",
  { icon: <StarIcon />, label: "Starred messages" },
  { icon: <SettingIcon fontSize="small" />, label: "Settings" },
  { icon: <SelectIcon fontSize="small" />, label: "Select Chats" },
  // { icon: <Logout fontSize="small" />, label: "Logout", logout: true },
];

export default function AccountMenu() {
  const authUser = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  return (
    <>
      <Tooltip title="Account settings">
        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{ ml: 2 }}
        >
          <MenuIcon />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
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
        <MenuItem onClick={() => navigate("/my-profile")} color="#3E4956">
          <ListItemIcon>
            {/* <Avatar alt="Remy Sharp" src={authUser.image} /> */}
            <Avatar
              alt={authUser?.fullName || "User"}
              src={authUser?.image || "/default-avatar.png"}
            />
          </ListItemIcon>
          My Profile
        </MenuItem>
        {menuItems.map((item, index) =>
          item === "divider" ? (
            <Divider key={index} />
          ) : (
            <MenuItem
              color="#3E4956"
              key={index}
              onClick={() => setAnchorEl(null)}
              sx={item.logout ? { color: "#FF4C6D" } : {}}
            >
              <ListItemIcon>{item.icon}</ListItemIcon> {item.label}
            </MenuItem>
          )
        )}
        <MenuItem
          onClick={() => {
            dispatch(logout());
            navigate("/signin", { replace: true });
            setAnchorEl(null);
          }}
          sx={{ color: "#FF4C6D" }}
        >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </>
  );
}
