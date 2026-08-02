import axios from "axios";

const PixelApi = import.meta.env.VITE_PEXEL_KEY;
const UnsplashApi = import.meta.env.VITE_UNSPLASH_KEY;
const gifApi = import.meta.env.VITE_GIF_KEY?.trim();

export const fetchUnsplash = async (query, page = 1, per_page = 15) => {
  const res = await axios.get("https://api.unsplash.com/search/photos", {
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${UnsplashApi}` },
  });
  return res.data;
};

export const fetchPexel = async (query, page = 1, per_page = 10) => {
  const res = await axios.get("https://api.pexels.com/v1/videos/search", {
    params: { query, page, per_page },
    headers: { Authorization: PixelApi },
  });

  return res.data;
};

export const fetchGif = async (query, offset = 0, limit = 20) => {
  const res = await axios.get("https://api.giphy.com/v1/gifs/search", {
    params: {
      api_key: gifApi,
      q: query,
      offset,
      limit,
    },
  });

  return res.data;
};
