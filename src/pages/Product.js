import { Link} from 'react-router-dom';
import {Routes,Route} from 'react-router-dom';
import fruits from '../images/fruits.webp';
import grains from '../images/grains.webp';
import dairypro from '../images/dairy.webp';
import household from '../images/healthcare.webp';
import snacks from '../images/snacks.webp';
import frozen from '../images/frozen foods.webp';
import beverages from '../images/beverages.webp';
import masala from '../images/masalas.webp';
import Fruits from './Fruits';





function Product() {
    
  return (
    <div style={{
        padding:'20px',
        textAlign:'center'
    }}>
      

      {/* search bar */}
      <div className="container mt-3" style={{maxWidth:'600px'}}>
        <input type='text' placeholder='Search Items' className='form-control'></input>
    </div>

    {/* <!-- product display starts --> */}
    <div className='container mt-5'>
        <h2 className='mb-5'>  CATEGORIES AVAILABLE</h2>
        {/* <!-- crating row(row 1) --> */}
        <div className="row">
            <div class="col-md-3">
                {/* <!-- CARD 1 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={fruits} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Fruits</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Fruits are natural, sweet, and nutritious foods that come from plants and trees. They are rich in vitamins, minerals, fiber, and antioxidants</p>
                        <Link to='/fruits'> <button className='btn btn-primary'>View more</button> </Link>
                    </div>
                </div>
            </div>

            <div class="col-md-3">
                {/* <!-- CARD 2 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={grains} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Grains and staples</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Grains and staples are the foundation . knesduefu debfueiwfe ewifuufe They provide essential carbohydrates, fiber. grains include rice, wheat, corn, and oats.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 2 ends */}

            <div class="col-md-3">
                {/* <!-- CARD 3 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={dairypro} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Dairy Products</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Grains and staples are the foundation . knesduefu debfueiwfe ewifuufe They provide essential carbohydrates, fiber. grains include rice, wheat, corn, and oats.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 3 ends */}

            <div class="col-md-3">
                {/* <!-- CARD 4 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={household} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Household and Personal Care</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Household and personal care products eefbuwefbwe wiufgwef wefuygwyefe are essential for maintaining cleanliness, hygiene, and a healthy lifestyle.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 4 ends */}
            </div>
            {/* row 1 ends */}

         {/* row 2 starts */}
        <div className="row">
            <div className="col-md-3">
                {/* <!-- CARD 1 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div className="card-header">
                        <img style={{height:'190px'}} src={snacks} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Snacks and Packaged foods</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Snacks are quick, ready-to-eat items   that satisfy small hunger cravings between meals. They include chips, namkeens, and biscuits.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>

            <div class="col-md-3">
                {/* <!-- CARD 2 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={frozen} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Frozen Foods</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Grains and staples are the foundation . knesduefu debfueiwfe ewifuufe They provide essential carbohydrates, fiber. grains include rice, wheat, corn, and oats.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 2 ends */}

            <div class="col-md-3">
                {/* <!-- CARD 3 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={beverages} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Beverages</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Grains and staples are the foundation . knesduefu debfueiwfe ewifuufe They provide essential carbohydrates, fiber. grains include rice, wheat, corn, and oats.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 3 ends */}

            <div class="col-md-3">
                {/* <!-- CARD 4 --> */}
                <div className="card" style={{width:'18rem'}}>
                    <div class="card-header">
                        <img style={{height:'190px'}} src={masala} className='card-img-top' alt='fruit images'></img>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Oils and Masalas</h5>
                        <p className="card-text" style={{textAlign:'justify'}}>Household and personal care products eefbuwefbwe wiufgwef wefuygwyefe are essential for maintaining cleanliness, hygiene, and a healthy lifestyle.</p>
                        <button className='btn btn-primary'>view more</button>
                    </div>
                </div>
            </div>
           {/* card 4 ends */}

            </div>
            </div>


            {/*footer section start */}
         <div class="footer mt-3 bg-secondary">
      {/* <!-- row 1 starts --> */}
       <div class="container">
      <div class="row ">
        {/* <!-- column 1 --> */}
        <div class="col-md-4 mt-5">
          <h3>CONTACT</h3>
          <ul>
            <li class="mt-2">04295-226666</li>
            <li class="mt-2">04295-223775</li>
            <li class="mt-2">PH : 8654454696</li>
          </ul>
        </div>

        {/* <!-- column 2 --> */}
        <div class="col-md-4 mt-5">
          <h3>GROCIFY-STOCKHUB</h3>
          <ul>
            <li class="mt-2">Milky Mist</li>
            <li class="mt-2">Arun Ice-cream</li>
            <li class="mt-2">ShipFresh Beverages</li>
            <li class="mt-2">Achi Masala</li>
            <li class="mt-2">Britannia</li>
          </ul>
        </div>
    
        {/* <!-- column 3 --> */}
        <div class="col-md-4 mt-5">
          <h3>BRANCH</h3>
          <ul>
            <li class="mt-2">Coimbatore</li>
            <li class="mt-2">Chennai</li>
            <li class="mt-2">Erode</li>
            <li class="mt-2">Selam</li>
            <li class="mt-2">Tiruppur</li>
          </ul>
        </div>
        
      </div>
      {/* <!-- row 1 ends --> */}

      {/* <!-- row 2 starts --> */}
      <div class="row ">
        {/* <!-- column 1 --> */}
        <div class="col-md-4 mt-5">
          <h3>ADDRESS</h3>
          <address>1/231 Jega Jeevan Ram Street Eripatti,Pollachi,Coimbatore,642205</address>
        </div>

        {/* <!-- column 2 --> */}
        <div class="col-md-4 mt-5">
          <h3>INSTAGRAM</h3>
            <a href="https://www.instagram.com/sk_caramel_05/">Click to view our instagram Profile </a>
        </div>
    
        {/* <!-- column 3 --> */}
        <div class="col-md-4 mt-5">
          <h3>EMAIL</h3>
           <a href="mailto:sasikunar85@gmail.com">Mail Us</a>
        </div>
        </div>
      </div>
    </div>

     <Routes>
        <Route path="/fruits" element={<Fruits/>}></Route>
     </Routes>


    </div>

     
  )
}

export default Product
