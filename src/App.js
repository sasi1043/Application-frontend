import './App.css';
import './pages/Grocify.css'
import {Link,Routes,Route} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './pages/Home';
import Login from './pages/Login';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Fruits from './pages/Fruits';




function App() {
  return (//use either <React.Fragment></React.Fragment> or use <></> empty tag
    <div >
      {/*navbar */}
      
      {/* <nav className='navbar navbar-expand-lg bg-body-tertiary'>
        <ul style={{textAlign:'center',listStyle:'none',display:'flex',gap:'20px' ,justifyContent:'center'}}>
        <li><Link to='/'>Home</Link> </li>
        <li><Link to='/login'>Login</Link> </li>
        <li><Link to='/contact'>Contact</Link> </li>
        <li><Link to='/product'>Product</Link> </li>
        </ul>
      </nav> */}


      {/* navbaar starts */}

      <nav class="navbar navbar-expand-lg" style={{backgroundColor:'skyblue'}}>
  <div class="container-fluid">
    <h4 style={{marginRight:'20px'}}>Grocify</h4>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarText">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        
          <li class="nav-item" style={{marginRight:'20px'}}><Link to='/'>Home</Link> </li>
  
        
           <li class="nav-item" style={{marginRight:'20px'}}><Link to='/product'>Product</Link> </li>
       
          <li class="nav-item" style={{marginRight:'20px'}}><Link to='/contact'>Contact</Link> </li>
      </ul>
      <span class="navbar-text">
         <li class="nav-item" style={{marginRight:'60px'}}><Link to='/login'>Login</Link> </li>
      </span>
    </div>
  </div>
</nav>







      {/* navbar ends */}
      
      {/*routing */}

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/product' element={<Product/>}></Route>
        <Route path='/fruits' element={<Fruits/>}></Route>
      </Routes>


    </div>
    
    
  );
}

export default App;
