import { Container, Form } from "react-bootstrap"
import { IconButton, Toolbar ,Typography} from "@mui/material"
import 'bootstrap/dist/css/bootstrap.min.css';
import FilterListIcon from '@mui/icons-material/FilterList';
import NotificationsIcon from '@mui/icons-material/Notifications';


function Fruits() {
  return (
    <Container maxWidth="lg">
      <Toolbar>
        <Typography variant="h5">
          GROCIFY
        </Typography>
        
        
        <Form.Control type="text" placeholder="Search your products" style={{marginLeft:'20px',maxWidth:'600px'}}></Form.Control>
    
 
         <Typography variant="h5" flexGrow={1}>
        <IconButton>
          <FilterListIcon tyle={{color:'black'}}></FilterListIcon>
        </IconButton>
        </Typography>

        <IconButton>
          <NotificationsIcon style={{color:'black'}}></NotificationsIcon>
        </IconButton>
        l
      </Toolbar>

    </Container>
  )
}

export default Fruits
