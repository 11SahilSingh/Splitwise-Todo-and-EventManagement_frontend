import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

function SahilCards2(props) {
  console.log("Props received in SahilCards2:", props); // ✅ log here

  const user = props.user; // shorter reference

  return (
    <Card sx={{ maxWidth: 345, margin: 2 }}>
      <CardMedia
        sx={{ height: 200 }}
        image={user?.picture?.large} // RandomUser API gives picture
        title={`${user?.name?.first} ${user?.name?.last}`}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {user?.name?.first} {user?.name?.last}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Email: {user?.email}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}

export default SahilCards2;
