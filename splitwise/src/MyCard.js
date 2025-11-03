import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function MyCard(props) {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={props?.user?.image}
        title={props.catagory}
      />

      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {props?.user?.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {props?.user?.description}
          Rs.
          {props?.user?.price}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
