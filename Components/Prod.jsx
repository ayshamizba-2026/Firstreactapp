import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  Grid,
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Rating,
  Stack,
  Divider,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Skeleton,
  Badge,
  IconButton,
  Alert,
  Paper,
  createTheme,
  ThemeProvider,
  CssBaseline,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

const API = 'https://dummyjson.com/products';

/* ---------- Theme ---------- */
const theme = createTheme({
  palette: {
    primary: { main: '#7e79c6' },
    secondary: { main: '#224461' }, 
    background: { default: '#f5f6f4', paper: '#ffffff' },
    text: { primary: '#1c2524', secondary: '#5b6866' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e3e7e5',
          boxShadow: 'none',
          transition: 'box-shadow .2s ease, transform .2s ease',
          '&:hover': {
            boxShadow: '0 10px 28px rgba(194,65,12,.14)',
            transform: 'translateY(-3px)',
          },
        },
      },
    },
  },
});

/* ---------- Helpers ---------- */
const prettify = (slug = '') =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const discountedPrice = (price, pct) =>
  (price - (price * pct) / 100).toFixed(2);

/* ---------- Product card ---------- */
function ProductCard({ item, liked, onLike, onAdd }) {
  const outOfStock = item.stock === 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ position: 'relative', bgcolor: '#eef1ef' }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="220"
            image={item.thumbnail}
            alt={item.title}
            sx={{ objectFit: 'contain', p: 2 }}
          />
        </CardActionArea>

        {item.discountPercentage > 0 && (
          <Chip
            label={`${Math.round(item.discountPercentage)}% off`}
            color="secondary"
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 700 }}
          />
        )}

        <IconButton
          aria-label="add to wishlist"
          onClick={() => onLike(item.id)}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(255,255,255,.9)',
            '&:hover': { bgcolor: '#fff' },
          }}
        >
          {liked ? (
            <FavoriteIcon sx={{ color: '#d6453d' }} />
          ) : (
            <FavoriteBorderIcon />
          )}
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {item.brand ? `${item.brand} · ` : ''}
          {prettify(item.category)}
        </Typography>

        <Typography variant="h6" sx={{ lineHeight: 1.25, mt: 0.5, mb: 1 }}>
          {item.title}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <Rating value={item.rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">
            {item.rating?.toFixed(1)}
          </Typography>
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.description}
        </Typography>
      </CardContent>

      <Divider />

      <CardActions sx={{ justifyContent: 'space-between', px: 2, py: 1.5 }}>
        <Box>
          <Typography variant="h6" color="primary" component="span">
            ₹{discountedPrice(item.price, item.discountPercentage)}
          </Typography>
          {item.discountPercentage > 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              component="span"
              sx={{ ml: 1, textDecoration: 'line-through' }}
            >
              ₹{item.price}
            </Typography>
          )}
          <Box>
            <Chip
              size="small"
              variant="outlined"
              color={outOfStock ? 'error' : item.stock < 10 ? 'warning' : 'primary'}
              label={
                outOfStock
                  ? 'Out of stock'
                  : item.stock < 10
                  ? `Only ${item.stock} left`
                  : 'In stock'
              }
              sx={{ mt: 0.5 }}
            />
          </Box>
        </Box>

        <Button
          variant="contained"
          disabled={outOfStock}
          startIcon={<AddShoppingCartIcon />}
          onClick={() => onAdd(item.id)}
        >
          Add
        </Button>
      </CardActions>
    </Card>
  );
}

/* ---------- Loading placeholder ---------- */
function CardSkeleton() {
  return (
    <Card>
      <Skeleton variant="rectangular" height={220} />
      <CardContent>
        <Skeleton width="40%" />
        <Skeleton width="80%" height={32} />
        <Skeleton width="60%" />
        <Skeleton height={60} />
      </CardContent>
    </Card>
  );
}

/* ---------- Page ---------- */
export default function Prod() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  // Load categories once
  useEffect(() => {
    axios
      .get(`${API}/categories`)
      .then((res) => setCategories(res.data))
      .catch((err) => console.log('Category error', err));
  }, []);

  // Load products whenever the category changes
  useEffect(() => {
    setLoading(true);
    setError('');
    const url =
      selectedCategory === 'All'
        ? `${API}?limit=0`
        : `${API}/category/${selectedCategory}`;

    axios
      .get(url)
      .then((res) => setProducts(res.data.products))
      .catch((err) => {
        console.log('Product error', err);
        setError('We could not load the products. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  // Search + sort on the client
  const visibleProducts = useMemo(() => {
    let list = products.filter((p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase())
    );
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, search, sortBy]);

  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const addToCart = (id) => setCart((c) => [...c, id]);

  const heading =
    selectedCategory === 'All' ? 'All Products' : prettify(selectedCategory);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Top bar */}
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ letterSpacing: '-0.01em' }}>
            Marketplace
          </Typography>
          <IconButton color="inherit" aria-label="cart">
            <Badge badgeContent={cart.length} color="secondary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Hero */}
      <Box sx={{ bgcolor: 'primary.main', color: '#fff', pt: { xs: 6, md: 9 }, pb: { xs: 8, md: 11 } }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3.4rem' }, maxWidth: 720 }}>
            Everyday essentials, from beauty to groceries
          </Typography>
          <Typography sx={{ mt: 2, maxWidth: 560, opacity: 0.85 }}>
            Browse our full range, filter by category and find something you
            love at a price that works.
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 3, opacity: 0.9 }}>
            <LocalShippingOutlinedIcon fontSize="small" />
            <Typography variant="body2">Free delivery on orders over ₹500</Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -5, pb: 8 }}>
        {/* Filter bar */}
        <Paper elevation={0} sx={{ p: 2.5, mb: 5, border: '1px solid #e3e7e5', boxShadow: '0 8px 24px rgba(194,65,12,.08)' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  label="Category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <MenuItem value="All">All categories</MenuItem>
                  {categories.map((cat) => (
                    <MenuItem key={cat.slug} value={cat.slug}>
                      {cat.name || prettify(cat.slug)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel id="sort-label">Sort by</InputLabel>
                <Select
                  labelId="sort-label"
                  label="Sort by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="default">Featured</MenuItem>
                  <MenuItem value="price-asc">Price: low to high</MenuItem>
                  <MenuItem value="price-desc">Price: high to low</MenuItem>
                  <MenuItem value="rating">Top rated</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Section heading */}
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 3 }}>
          <Typography variant="h5">{heading}</Typography>
          {!loading && (
            <Typography variant="body2" color="text.secondary">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
            </Typography>
          )}
        </Stack>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Product grid */}
        <Grid container spacing={3}>
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                  <CardSkeleton />
                </Grid>
              ))
            : visibleProducts.map((item) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                  <ProductCard
                    item={item}
                    liked={wishlist.includes(item.id)}
                    onLike={toggleWish}
                    onAdd={addToCart}
                  />
                </Grid>
              ))}
        </Grid>

        {!loading && !error && visibleProducts.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6">No products found</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Try a different search or choose another category.
            </Typography>
            <Button sx={{ mt: 2 }} onClick={() => { setSearch(''); setSelectedCategory('All'); }}>
              Clear filters
            </Button>
          </Box>
        )}
      </Container>
    </ThemeProvider>
  );
}
