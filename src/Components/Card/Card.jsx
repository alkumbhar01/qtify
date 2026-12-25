import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

import style from './Card.module.css'

export default function AlbumCard({ album, isSongCard }) {
  return (
    <Card className={style.cardContainer}>
        <div className={style.imageContainer}>
            <CardMedia
                sx={{ height: 125, width: '100%' }}
                image={album.image}
                title="green iguana"
            />
            { !isSongCard && <Typography className={style.followSection}>
                {album.follows + " "}Follows
              </Typography>
            }
            { isSongCard && <Typography className={style.followSection}>
                {album.likes + " "}Likes
              </Typography>
            }
        </div>
      <CardContent className={style.titleSection}>
        <span>{album.title}</span>
      </CardContent>
    </Card>
  );
}