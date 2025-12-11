/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

// useCountries.js
const useCountries = (options = {}) => {
  const { initialData = [], enabled = true } = options;
  const [state, setState] = useState({
    data: initialData,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!enabled) return;

    const fetchData = async () => {
      setState((prev) => ({ ...prev, loading: true }));

      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,cca2,idd"
        );
        const data = await formatCountries(await response.json());
        setState({ data, loading: false, error: null });
      } catch (error) {
        setState({ data: [], loading: false, error: error.message });
      }
    };

    fetchData();
  }, [enabled]);

  const formatCountries = (data) => {
    return data
      .map((country) => ({
        name: country.name.common,
        flag: country.flags.png,
        code: country.cca2,
        callingCode: formatCallingCode(country.idd),
      }))
      .filter((c) => c.callingCode);
  };

  const formatCallingCode = (idd) => {
    if (!idd?.root) return "";
    return `${idd.root}${idd.suffixes?.[0] || ""}`.replace(/\s+/g, "");
  };

  return {
    countries: state.data,
    isLoading: state.loading,
    error: state.error,
    isEmpty: !state.loading && !state.error && state.data.length === 0,
  };
};

export default useCountries;
