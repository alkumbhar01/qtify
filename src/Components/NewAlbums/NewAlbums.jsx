import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/grid";
import AlbumCard from "../Card/Card";

import Cardgrid from "../Cardgrid/Cardgrid";
import { Typography } from "@mui/material";

import style from "./NewAlbums.module.css";

const NewAlbums = ({ albums, showNewAll, showNewAllhandler }) => {
  return (
    <>
      <div className={style.handlerContainer}>
        <Typography>New Albums</Typography>
        <button className={style.showAll} onClick={showNewAllhandler}>
          {showNewAll ? "Collapse" : "Show all"}
        </button>
      </div>
      {!showNewAll ? (
        <Swiper
          // install Swiper modules
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={7}
          slidesPerView={7}
          slidesPerGroup={7}
          navigation
          onSwiper={(swiper) => console.log(swiper)}
          onSlideChange={() => console.log("slide change")}
          grid={{ rows: 1, fill: "row" }}
        >
          {albums &&
            albums.map((album) => {
              return (
                <SwiperSlide>
                  <AlbumCard album={album} />
                </SwiperSlide>
              );
            })}
        </Swiper>
      ) : (
        <Cardgrid albums={albums} />
      )}
    </>
  );
};

export default NewAlbums;
