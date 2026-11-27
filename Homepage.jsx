 import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Grid } from '@mui/material';

export default function Homepage() {
  return (
    
   <Grid container spacing={3} sx={{
  minHeight: "100vh",
  padding: "30px",
  justifyContent: "center",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #2b5876 100%)"
}}>
   {/* Homepage Title */}
  <Grid size={12}>
    <Typography
      variant="h3"
      sx={{
        textAlign: "center",
        fontWeight: "bold",
        color: "white",
        letterSpacing: "3px",
        paddingTop: "15px",
        textShadow: "2px 3px 8px rgba(0,0,0,0.4)"
      }}
    >
      👟 SoleStyle
    </Typography>
 <Typography
      variant="h6"
      sx={{
        textAlign: "center",
        color: "#ffcc80",
        paddingBottom: "20px",
        fontStyle: "italic"
      }}
    >
      Step Into Style – Discover Your Perfect Footwear!
    </Typography>
  </Grid>

    <Grid size={2}>
   
    <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
        sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR10kOLYbFe11m_sMR9eMnSZ3LoI7xCxZsThQIhUOgtfg&s=10"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
        <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
          Silva Off White Suede Sneakers | Minimalist Low-Top Retro Footwear
        </Typography>
      </CardContent>
      <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
        <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
       </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
        sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://frenchcrown.in/cdn/shop/files/FT-188_2.jpg?v=1703652263&width=1000"
      />
     <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
        <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
          Irish Coffee Brown Textured Vegan Leather Derby Shoes
        </Typography>
      </CardContent>
   <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
       <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
        <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
       <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
        sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://rukminim3.flixcart.com/image/480/640/xif0q/shoe/l/b/c/9-news-9717-9-shoefly-olive-original-imahptrbmk4kazav.jpeg?q=90"
      />
   <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
         World Wear Footwear Casual Sneakers Shoes For Men Mexico-11 Sneakers
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}><Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
       <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
        sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://ik.imagekit.io/4sjmoqtje/tr:c-at_max/cdn/shop/files/silver-womens-footwear-with-embellished-faux-leather-detail-work-sg206441-1_5ecc3ad8-0da3-493a-b1a6-2d1ff77bd94e.jpg?v=1764824625&w=1000"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
         Silver Womens Footwear With Embellished Detail Work
        </Typography>
      </CardContent>
      <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
        <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
      <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
        sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/resize-w:700/000000410589381006/P-zM3lmKOAU-000000410589381006_1.jpg?dpr=1"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
        <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
       JEWELLS-IN Black Heels Sandals
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
        <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg,  #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
       <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
      sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://www.lydclondon.in/cdn/shop/files/20_black_model.jpg?v=1766408034&width=720"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
         Black Block Heel Sandals for Women
        </Typography>
      </CardContent>
      <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
       <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
       <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
      sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://carafashions.com/cdn/shop/files/footwear_41.jpg?v=1783784818&width=2048"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
        <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
       Festive Glide Beaded Heels
        </Typography>
      </CardContent>
    <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
        <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg,  #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
       sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://www.aroundalways.com/cdn/shop/files/PrayagSandals_6.jpg?v=1776875626"
      />
     <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
        <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
        Prayag Banarasi Sandals
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
       <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg,  #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
       sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://images.meesho.com/images/products/978335777/m2ioo_512.webp?width=512"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
     Women Stylish Black Pointed Toe High Heels Sandals 
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
        <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
    sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTESqCkcf8zr_Q460heTTMtT9g4OeuiaLBJRJCBM87kGg&s"
      />
    <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
     Ethnic Footwear for Men
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
       <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
       sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzBUb3M8wV0LIaT6qDzNS3pLMM9OJuFnFVtu_r4aObxQ&s=10"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
     Women Ethnic Wear  
        </Typography>
      </CardContent>
      <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
      <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
       <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>

<Grid size={2}>
      <Card
  style={{ padding: 8 }}
  sx={{
    maxWidth: 345,
    width: "100%",
    margin: "auto",
    minHeight: 350,
    borderRadius: "18px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
    transition: "all 0.4s ease",
    "&:hover": {
      transform: "translateY(-10px) scale(1.02)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.28)"
    }
  }}
>
      <CardMedia
      sx={{
  height: 180,
  objectFit: "contain",
  borderRadius: "12px",
  backgroundColor: "rgba(255,255,255,0.8)",
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)"
  }
}}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmPPzTDWyOcAj1sV9WZiYQwam8irIwaEp9OChL4pkUw&s=10"
      />
      <CardContent sx={{
  minHeight: "85px",
  padding: "15px 10px"
}}>
        <Typography gutterBottom variant="h5" component="div">
          
        </Typography>
       <Typography
  variant="subtitle2"
  sx={{
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.6
  }}
>
     Women Stylish Brown Shoes
        </Typography>
      </CardContent>
     <CardActions sx={{
  display: "flex",
  justifyContent: "space-between",
  padding: "10px"
}}>
       <Button
  size="small"
  variant="contained"
  sx={{
    background: "linear-gradient(45deg, #cabaa1, #3a08af)",
    color: "white",
    fontWeight: "bold",
    borderRadius: "20px",
    padding: "7px 14px",
    boxShadow: "0 4px 12px rgba(255,152,0,0.4)",
    "&:hover": {
      background: "linear-gradient(45deg, #ff5722, #ff9800)",
      transform: "scale(1.08)"
    }
  }}
>
  Rs.2,999
</Button>
        <Button
  size="small"
  sx={{
    color: "white",
    fontWeight: "bold",
    border: "1px solid rgba(255,255,255,0.7)",
    borderRadius: "20px",
    padding: "6px 12px",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.2)",
      transform: "scale(1.05)"
    }
  }}
>
  View More
</Button>
      </CardActions>
    </Card>
</Grid>




    </Grid>
  );
}

  