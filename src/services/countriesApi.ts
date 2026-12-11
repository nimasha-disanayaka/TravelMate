import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { Country } from "../types/country";

// REST Countries v5 data structure
interface ApiCountry {
  uuid: string;

  names: {
    common: string;
    official: string;
  };

  codes: {
    alpha_2: string;
    alpha_3: string;
  };

  capitals?: {
    name: string;
  }[];

  flag?: {
    url_png?: string;
    url_svg?: string;
    description?: string;
  };

  region?: string;
  subregion?: string;
  population?: number;

  area?: {
    kilometers: number;
  };

  languages?: {
    iso639_3: string;
    name: string;
  }[];

  currencies?: {
    code: string;
    name: string;
    symbol?: string;
  }[];
}

interface ApiResponse {
  success?: boolean;

  data: {
    objects: ApiCountry[];
  };
}

// Convert API data to our Country structure
function mapCountry(item: ApiCountry): Country {
  return {
    cca3: item.codes?.alpha_3 || item.uuid,

    name: {
      common: item.names?.common || "Unknown",
      official: item.names?.official || item.names?.common || "Unknown",
    },

    capital: item.capitals?.map((capital) => capital.name) || [],

    region: item.region || "Unknown",

    subregion: item.subregion,

    population: item.population || 0,

    area: item.area?.kilometers || 0,

    flags: {
      png: item.flag?.url_png || "",
      svg: item.flag?.url_svg || "",
      alt: item.flag?.description,
    },

    languages: Object.fromEntries(
      (item.languages || []).map((language) => [
        language.iso639_3,
        language.name,
      ]),
    ),

    currencies: Object.fromEntries(
      (item.currencies || []).map((currency) => [
        currency.code,
        {
          name: currency.name,
          symbol: currency.symbol,
        },
      ]),
    ),
  };
}

// Create REST Countries API
export const countriesApi = createApi({
  reducerPath: "countriesApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.restcountries.com/countries/v5",

    prepareHeaders: (headers) => {
      const apiKey = process.env.EXPO_PUBLIC_REST_COUNTRIES_API_KEY;

      console.log("API KEY AVAILABLE:", Boolean(apiKey));

      if (apiKey) {
        headers.set("Authorization", `Bearer ${apiKey.trim()}`);
      }

      headers.set("Accept", "application/json");

      return headers;
    },
  }),

  endpoints: (builder) => ({
    // Get all countries
    getCountries: builder.query<Country[], void>({
      async queryFn(_arg, _api, _extraOptions, fetchWithBQ) {
        const countries: Country[] = [];

        const limit = 100;
        let offset = 0;

        // Safety limit to prevent endless requests
        for (let page = 0; page < 20; page++) {
          console.log("FETCHING COUNTRIES:", { limit, offset });

          const response = await fetchWithBQ({
            url: "",
            params: {
              limit,
              offset,
              response_fields:
                "uuid,names.common,names.official,codes.alpha_3,capitals,flag.url_png,flag.url_svg,region",
            },
          });

          // Check API errors
          if (response.error) {
            console.log("API ERROR:", JSON.stringify(response.error, null, 2));

            return {
              error: response.error,
            };
          }

          const result = response.data as ApiResponse;

          // Debug API response
          console.log("API RESPONSE:", JSON.stringify(result).slice(0, 1500));

          const items = result?.data?.objects;

          // Validate response
          if (!Array.isArray(items)) {
            console.log("INVALID COUNTRIES RESPONSE");

            return {
              error: {
                status: "CUSTOM_ERROR",
                error: "Invalid countries response",
              },
            };
          }

          console.log("COUNTRIES RECEIVED:", items.length);

          countries.push(...items.map(mapCountry));

          if (items.length < limit) {
            countries.sort((a, b) =>
              a.name.common.localeCompare(b.name.common),
            );

            console.log("TOTAL COUNTRIES:", countries.length);

            return { data: countries };
          }

          offset += limit;
        }

        return {
          error: {
            status: "CUSTOM_ERROR",
            error: "Pagination limit exceeded",
          },
        };
      },
    }),

    // Get individual country details
    getCountryByCode: builder.query<Country, string>({
      query: (code) => ({
        url:
          code.length === 3
            ? `codes.alpha_3/${encodeURIComponent(code)}`
            : `uuid/${encodeURIComponent(code)}`,

        validateStatus: (response, result) =>
          response.status === 200 &&
          Array.isArray(result?.data?.objects) &&
          result.data.objects.length > 0,
      }),

      transformResponse: (response: ApiResponse) =>
        mapCountry(response.data.objects[0]),
    }),
  }),
});

export const { useGetCountriesQuery, useGetCountryByCodeQuery } = countriesApi;
