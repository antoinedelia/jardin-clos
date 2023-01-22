import React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Box from '@mui/material/Box';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import IconButton from '@mui/material/IconButton';
import InfoIcon from '@mui/icons-material/Info';
import { maxHeight } from '@mui/system';

function Gallery(props) {
    console.log(props)
    const items = props.images;

    function srcset(image, size, rows = 1, cols = 1) {
        return {
            src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
            srcSet: `${image}?w=${size * cols}&h=${size * rows
                }&fit=crop&auto=format&dpr=2 2x`,
        };
    }

    return (
        <div>
            <Box className='center' sx={{ display: { xs: 'none', md: 'flex' } }}>
                <ImageList sx={{ width: 800, height: maxHeight }} cols={3} rowHeight={200}>
                    {items.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                            <ImageListItemBar
                                title={item.title}
                                actionIcon={
                                    <IconButton sx={{ color: 'rgba(255, 255, 255, 0.54)' }} aria-label={`info about ${item.title}`}>
                                        <InfoIcon />
                                    </IconButton>
                                }
                            />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
            <Box className='center' sx={{ display: { xs: 'flex', md: 'none' } }}>
                <ImageList sx={{ width: 500, height: maxHeight }} cols={2} rowHeight={200}>
                    {items.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                            <ImageListItemBar
                                title={item.title}
                                actionIcon={
                                    <IconButton sx={{ color: 'rgba(255, 255, 255, 0.54)' }} aria-label={`info about ${item.title}`}>
                                        <InfoIcon />
                                    </IconButton>
                                }
                            />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
        </div>
    );
}

export default Gallery;