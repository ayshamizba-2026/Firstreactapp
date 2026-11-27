import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  AppBar,
  Avatar,
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Chip,
  CircularProgress,
  Collapse,
  Container,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import axios from "axios";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: expand ? "rotate(180deg)" : "rotate(0deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

const StyledCard = styled(Card)(({ theme }) => ({
  width: "100%",
  maxWidth: 380,
  borderRadius: 18,
  overflow: "hidden",
  transition: "transform 0.25s ease, box-shadow 0.25s ease",
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 18px 40px rgba(0, 0, 0, 0.15)",
  },
}));

const StyledCardMedia = styled(CardMedia)({
  height: 210,
  transition: "transform 0.4s ease",
  "&:hover": {
    transform: "scale(1.06)",
  },
});

export default function Receipies() {
  const [recipes, setRecipes] = React.useState([]);
  const [tags, setTags] = React.useState([]);
  const [selectedTag, setSelectedTag] = React.useState("All");
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [expandedId, setExpandedId] = React.useState(null);

  const fetchRecipes = async (tag = "All") => {
    try {
      setLoading(true);
      setError("");

      const url =
        tag === "All"
          ? "https://dummyjson.com/recipes"
          : `https://dummyjson.com/recipes/tag/${tag}`;

      const response = await axios.get(url);
      setRecipes(response.data.recipes || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes/tags");
      setTags(response.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  React.useEffect(() => {
    fetchRecipes();
    fetchTags();
  }, []);

  const handleTagChange = (event) => {
    const value = event.target.value;
    setSelectedTag(value);
    fetchRecipes(value);
  };

  const handleExpandClick = (id) => {
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f6f4ef" }}>
      {/* Header */}
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(90deg, #45478c, #30359b)",
          boxShadow: "none",
        }}
      >
        <Toolbar sx={{ justifyContent: "center", py: 2 }}>
          <RestaurantMenuIcon sx={{ mr: 1.5, fontSize: 34 }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              letterSpacing: 1,
              color: "#fff",
            }}
          >
            Delicious Recipes
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 5 }}>
        {/* Main heading */}
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 800,
            color: "#2d2a26",
            mb: 1,
          }}
        >
          Explore Tasty Recipes
        </Typography>

        <Typography
          variant="h6"
          align="center"
          sx={{
            color: "#6b6b6b",
            mb: 5,
            maxWidth: 650,
            mx: "auto",
          }}
        >
          Discover easy, delicious dishes from around the world. Filter recipes
          by tags and explore full ingredients and cooking instructions.
        </Typography>

        {/* Filter section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 6,
          }}
        >
          <FormControl sx={{ width: 320 }}>
            <InputLabel id="recipe-tag-label">Filter by Tag</InputLabel>
            <Select
              labelId="recipe-tag-label"
              value={selectedTag}
              label="Filter by Tag"
              onChange={handleTagChange}
              sx={{
                borderRadius: 3,
                backgroundColor: "#fff",
              }}
            >
              <MenuItem value="All">All Recipes</MenuItem>

              {tags.map((tag) => (
                <MenuItem key={tag} value={tag}>
                  {tag}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Loading state */}
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress sx={{ color: "#ff6b35" }} />
          </Box>
        )}

        {/* Error state */}
        {error && (
          <Typography align="center" color="error" sx={{ mb: 4 }}>
            {error}
          </Typography>
        )}

        {/* Recipe cards */}
        {!loading && !error && (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 4,
              justifyContent: "center",
            }}
          >
            {recipes.map((recipe) => {
              const isExpanded = expandedId === recipe.id;

              return (
                <StyledCard key={recipe.id}>
                  <CardHeader
                    avatar={
                      <Avatar
                        sx={{
                          bgcolor: "#ff6b35",
                          fontWeight: 700,
                        }}
                      >
                        {recipe.name?.charAt(0) || "R"}
                      </Avatar>
                    }
                    action={
                      <Chip
                        label={recipe.difficulty}
                        size="small"
                        sx={{
                          mt: 1,
                          fontWeight: 600,
                          backgroundColor: "#fff3e0",
                          color: "#8b6ac0",
                        }}
                      />
                    }
                    title={
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {recipe.name}
                      </Typography>
                    }
                    subheader={
                      <Typography variant="body2" sx={{ color: "#777" }}>
                        {recipe.cuisine} Cuisine
                      </Typography>
                    }
                  />

                  <Box sx={{ overflow: "hidden" }}>
                    <StyledCardMedia
                      component="img"
                      image={recipe.image}
                      alt={recipe.name}
                    />
                  </Box>

                  <CardContent>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{ mb: 1.5 }}
                    >
                      <Rating
                        value={recipe.rating}
                        precision={0.1}
                        readOnly
                        size="small"
                      />
                      <Typography variant="body2" sx={{ color: "#777" }}>
                        ({recipe.reviewCount} reviews)
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                      <Chip
                        icon={<AccessTimeIcon />}
                        label={`${recipe.prepTimeMinutes + recipe.cookTimeMinutes} min`}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        icon={<LocalFireDepartmentIcon />}
                        label={`${recipe.caloriesPerServing} kcal`}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>

                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, mb: 0.5 }}
                    >
                      Ingredients
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", mb: 2 }}
                    >
                      {recipe.ingredients.slice(0, 4).join(", ")}
                      {recipe.ingredients.length > 4 && " ..."}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ flexWrap: "wrap", gap: 1 }}
                    >
                      {recipe.tags?.slice(0, 3).map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            backgroundColor: "#e8f5e9",
                            color: "#2e7d32",
                            fontWeight: 600,
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <ExpandMore
                      expand={isExpanded}
                      onClick={() => handleExpandClick(recipe.id)}
                      aria-expanded={isExpanded}
                      aria-label="show more"
                    >
                      <ExpandMoreIcon />
                    </ExpandMore>

                    <Typography variant="body2" sx={{ color: "#777" }}>
                      {isExpanded ? "Hide Recipe" : "View Recipe"}
                    </Typography>
                  </CardActions>

                  <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                    <CardContent
                      sx={{
                        pt: 0,
                        backgroundColor: "#fffaf3",
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, mb: 1 }}
                      >
                        Full Ingredients
                      </Typography>

                      <Box component="ul" sx={{ pl: 3, mb: 2 }}>
                        {recipe.ingredients.map((ingredient, index) => (
                          <Typography
                            component="li"
                            variant="body2"
                            key={index}
                            sx={{ color: "text.secondary", mb: 0.5 }}
                          >
                            {ingredient}
                          </Typography>
                        ))}
                      </Box>

                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, mb: 1 }}
                      >
                        Instructions
                      </Typography>

                      <Box component="ol" sx={{ pl: 3 }}>
                        {recipe.instructions.map((step, index) => (
                          <Typography
                            component="li"
                            variant="body2"
                            key={index}
                            sx={{ color: "text.secondary", mb: 1 }}
                          >
                            {step}
                          </Typography>
                        ))}
                      </Box>
                    </CardContent>
                  </Collapse>
                </StyledCard>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
}