import { Typography, Box } from '@mui/material';
import NavBar from './NavBar';

const Home = () => {
  return (
    <>
      <NavBar />
      <Box sx={{ p: 4}}>
        <Typography variant="h2">Home</Typography>
      </Box>
    </>
  );
};

export default Home;