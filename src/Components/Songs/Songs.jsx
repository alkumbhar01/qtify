import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import "swiper/css/grid";

import React, { useEffect } from "react";
import Box from '@mui/material/Box';

import { Typography } from '@mui/material';

import AlbumCard from "../Card/Card";
import style from './Songs.module.css'

import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

const SongsSwiper = ({ songsData })=>{
    return (
        <>
            <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={7}
            slidesPerView={7}
            slidesPerGroup={7}
            navigation
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log('slide change')}
            grid={{ rows: 1, fill: "row" }}
            >
            {
            songsData && songsData.map((song)=>{
                return <SwiperSlide><AlbumCard album={song} isSongCard={true}/></SwiperSlide>
                })
            }
            </Swiper>
        </>
    )
}


export default function Songs({ songsData, showNewAll, showNewAllhandler, genres }) {
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // Identify the selected genre
  const selectedSongs =
    value === '1'
      ? songsData.all
      : songsData[genres[Number(value) - 2]?.key];

  return (
    <Box sx={{ width: '100%', typography: 'body1', paddingTop:'20px', margin:'0 0.6rem' }}>
        <div className={style.handlerContainer}>
            <Typography>
                Songs
            </Typography>
        </div> 
        <TabContext value={value}>
            <TabList
            onChange={handleChange}
            aria-label="songs genre tabs"
            sx={{
                '& .MuiTabs-indicator': {
                    backgroundColor: '#34C94B',
                    height: '3px'
                },
                '& .MuiTab-root': {
                    color: '#FFFFFF',
                    textTransform: 'none'
                },
                '& .MuiTab-root.Mui-selected': {
                    color: '#FFFFFF'
                }
            }}
            >
                <Tab label="All" value="1" />

                {genres && genres.map((genre, index) => (
                    <Tab
                    key={genre.key}
                    label={genre.label}
                    value={String(index + 2)}
                    />
                ))}
            </TabList>

            <TabPanel value={value}>
                <SongsSwiper songsData={selectedSongs || []} />
            </TabPanel>

        </TabContext>
    </Box>
  );
}
