import React from "react";
import { Grid } from "@mui/material";
import AlbumCard from "../Card/Card";

const Cardgrid = ({ albums }) => {
    return (
        <Grid container spacing={2}>
            {albums && albums.map((album) => (
                <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 12 / 7 }}
                    key={album.id}
                >
                    <AlbumCard album={album} />
                </Grid>
            ))}
        </Grid>
    );
};

export default Cardgrid;