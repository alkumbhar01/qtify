import Hero from '../Hero/Hero'
import styles from './Home.module.css'
import TopAlbums from '../TopAlbums/TopAlbums'
import NewAlbums from '../NewAlbums/NewAlbums'
import { useEffect, useState } from 'react';
import axios from "axios";

function Home() {

  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbum] = useState([]);

  const [showTopAll, setShowTopAll] = useState(false);
  const [showNewAll, setShowNewAll] = useState(false);

  const fetchNewAlbums = async ()=>{
    try{
    const response = await axios.get('https://qtify-backend.labs.crio.do/albums/new');
    setNewAlbum(response.data);
    } catch (error){
     console.log("Error",error); 
    }

  }

  const fetchAlbums = async ()=>{
    try{
    const response = await axios.get('https://qtify-backend.labs.crio.do/albums/top');
    setTopAlbums(response.data);
    } catch (error){
     console.log("Error",error); 
    }

  }

  const showTopAllhandler = ()=>{
    setShowTopAll(!showTopAll);
  }

  const showNewAllhandler = ()=>{
    console.log("Akshay showNewAllhandler called : ",showNewAll);
    setShowNewAll(!showNewAll);
  }

  useEffect(()=>{
    fetchAlbums();
    fetchNewAlbums();
  },[]);

  return (
    <div className={styles.home}>
      <Hero />
      <TopAlbums albums={topAlbums} showTopAll={showTopAll} showTopAllhandler={showTopAllhandler}/>
      <NewAlbums albums={newAlbums} showNewAll={showNewAll} showNewAllhandler={showNewAllhandler} />
    </div>
  );
}

export default Home;
