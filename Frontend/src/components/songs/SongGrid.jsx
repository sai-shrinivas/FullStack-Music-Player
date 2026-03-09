import React from "react";
import "../../css/songs/SongGrid.css";
import SongCard from "./SongCard";

const SongGrid = ({ songs, onSelectFav }) => {
  songs = (songs || []).filter(Boolean);

  if (!songs || songs.length === 0) {
    return (
      <div className="song-grid-empty">
        <p className="empty-text">No Favoutite songs yet..</p>
        <p className="empty-subtext">
          Start exploring and add songs to your Favourites
        </p>
      </div>
    );
  }
  return (
    <div className="song-grid-wrapper">
      <h2 className="song-grid-heading">Your Favourites</h2>
      <div className="song-grid">
        {songs.map((song) =>
          song ? (
            <SongCard
              key={song.id}
              song={song}
              onSelectFav={() => onSelectFav(song)}
            />
          ) : null,
        )}
      </div>
    </div>
  );
};

export default SongGrid;
