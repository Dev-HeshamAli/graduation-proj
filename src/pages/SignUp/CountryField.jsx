/* eslint-disable react/prop-types */
import {
  Autocomplete,
  Avatar,
  Box,
  TextField,
  Typography,
} from "@mui/material";
import { styles } from "./signUp.styles";
import useCountries from "../../hooks/useCountries";
import { Controller } from "react-hook-form";

const CountryField = ({ name, control, error }) => {
  const {
    countries,
    isLoading,
    isEmpty,
    error: apiError,
  } = useCountries({
    initialData: [],
    enabled: true,
  });

  if (isEmpty) return <div>No countries...</div>;
  if (isLoading) return <div>Loading countries...</div>;
  if (apiError) return <div>Error: {apiError}</div>;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => {
        const selectedCountry = countries.find((c) => c.name === value);

        return (
          <Autocomplete
            fullWidth
            options={countries}
            value={selectedCountry || null}
            onChange={(_, newValue) => onChange(newValue?.name || "")}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(option, value) => option.name === value.name}
            renderOption={(props, option) => {
              const { key, ...otherProps } = props; // Extract key from props
              return (
                <Box
                  component="li"
                  key={key} // Add key directly here
                  sx={{ display: "flex", gap: 1, alignItems: "center" }}
                  {...otherProps} // Spread remaining props without key
                >
                  <Avatar src={option.flag} sx={{ width: 24, height: 24 }} />
                  <Typography sx={{ flexGrow: 1 }}>{option.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {option.callingCode}
                  </Typography>
                </Box>
              );
            }}
            renderInput={(params) => (
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {selectedCountry && (
                  <Box sx={{ display: "flex", alignItems: "center", mr: 1 }}>
                    <Avatar
                      src={selectedCountry.flag}
                      sx={{ width: 24, height: 24, mr: 1 }}
                    />
                    <Typography variant="body2">
                      {selectedCountry.callingCode}
                    </Typography>
                  </Box>
                )}
                <TextField
                  {...params}
                  placeholder="Select Country"
                  variant="outlined"
                  sx={styles.textField}
                  error={!!error}
                  helperText={error?.message}
                />
              </Box>
            )}
          />
        );
      }}
    />
  );
};

export default CountryField;