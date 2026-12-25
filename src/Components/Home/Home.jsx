import Hero from '../Hero/Hero'
import styles from './Home.module.css'
import TopAlbums from '../TopAlbums/TopAlbums'
import { useEffect, useState } from 'react';
import axios from "axios";

function Home() {

  const [albums, setAlbums] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const fetchAlbums = async ()=>{
    try{
    const response = await axios.get('https://qtify-backend.labs.crio.do/albums/top');
    setAlbums(response.data);
    } catch (error){
     console.log("Error",error); 
    }

  }

  const showAllhandler = ()=>{
    setShowAll(!showAll);
  }

  useEffect(()=>{
    fetchAlbums();
  },[]);

  useEffect(()=>{
    setAlbums(albums);
  },[showAll]);

  return (
    <div className={styles.home}>
      <Hero />
      <TopAlbums albums={albums} showAll={showAll} showAllhandler={showAllhandler}/>
    </div>
  );
}

export default Home;
