import Hero from "../Hero/Hero";
import styles from "./Home.module.css";
import TopAlbums from "../TopAlbums/TopAlbums";
import NewAlbums from "../NewAlbums/NewAlbums";
import FAQ from "../FaqSection/FaqSection";
import MusicPlayer from "../MusicPlayer/MusicPlayer";
import { useEffect, useState } from "react";
import axios from "axios";
import Songs from "../Songs/Songs";

function Home() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbum] = useState([]);
  const [songsData, setSongsData] = useState({});
  const [genres, setGenres] = useState([]);
  const [faqs, setFaqs] = useState([]);

  const [showTopAll, setShowTopAll] = useState(false);
  const [showNewAll, setShowNewAll] = useState(false);

  const fetchAlbums = async () => {
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/albums/top",
      );
      setTopAlbums(response.data);
    } catch (error) {
      console.log("Error", error);
    }
  };

  const fetchNewAlbums = async () => {
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/albums/new",
      );
      setNewAlbum(response.data);
    } catch (error) {
      console.log("Error", error);
    }
  };

  const fetchGenres = async () => {
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/genres",
      );
      setGenres(response.data.data);
    } catch (error) {
      console.log("Error", error);
    }
  };

  const fetchFaqs = async ()=>{
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/faq",
      );
      console.log("Akshay response : ",response.data.data);
      setFaqs(response.data.data);
    } catch (error) {
      console.log("Error", error);
    }
  }

  const showTopAllhandler = () => {
    setShowTopAll(!showTopAll);
  };

  const showNewAllhandler = () => {
    setShowNewAll(!showNewAll);
  };

  useEffect(() => {
    fetchFaqs();
    fetchAlbums();
    fetchNewAlbums();
    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/songs",
        );

        const allSongs = response.data;
        const filteredSongs = {};

        genres.forEach((genre) => {
          filteredSongs[genre.key] = allSongs.filter(
            (song) => song.genre.key === genre.key,
          );
        });

        setSongsData({
          all: allSongs,
          ...filteredSongs,
        });
      } catch (error) {
        console.log("Error", error);
      }
    };

    if (genres.length > 0) {
      fetchSongs();
    }
  }, [genres]);

  return (
    <div className={styles.home}>
      <Hero />
      <TopAlbums
        albums={topAlbums}
        showTopAll={showTopAll}
        showTopAllhandler={showTopAllhandler}
      />
      <NewAlbums
        albums={newAlbums}
        showNewAll={showNewAll}
        showNewAllhandler={showNewAllhandler}
      />
      <Songs
        songsData={songsData}
        showNewAll={showNewAll}
        showNewAllhandler={showNewAllhandler}
        genres={genres}
      />
      <FAQ faqs={faqs}>
      </FAQ>
      <MusicPlayer />
    </div>
  );
}

export default Home;
