import axios from "axios";
const getSongs = async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.jamendo.com/v3.0/tracks?client_id=805bf988&format=jsonpretty&limit=15`,
    );
    const data = response.data;
    res.json(data);
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch songs", error: error.message });
  }
};

const PlaylistbyTag = async (req, res) => {
  try {
    const tag = (req.params.tag || req.query.tag || "").toString().trim();
    if (!tag) {
      return res.status(400).json({ message: "Missing Tag parameter" });
    }
    const limit = parseInt(req.query.limit ?? "10", 10) || 10;
    const client_Id = "805bf988";
    const params = {
      client_id: client_Id,
      format: "jsonpretty",
      limit: limit,
      search: tag,
    };
    const response = await axios.get(`https://api.jamendo.com/v3.0/tracks/`, {
      params,
    });
    return res.status(200).json(response.data);
    const data = response.data;
    res.status(200).json(data);
  } catch (error) {
    //console.error("getPlaylistByTag error:",error?.response?.data ?? error.message ?? error);
    res.status(500).json({
      message: "Failed to fetch playlist by tag",
      error: error.message,
    });
  }
};

const toggleFavourite = async (req, res) => {
  try {
    const user = req.user;
    const song = req.body.song;
    const exist = user.favourites.find((fav) => fav.id === song.id);
    if (exist) {
      user.favourites = user.favourites.filter((fav) => fav.id !== song.id);
    } else {
      user.favourites.push(song);
    }
    await user.save();
    return res.status(200).json(user.favourites);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to add favourite", error: error.message });
  }
};

export { getSongs, PlaylistbyTag, toggleFavourite };
