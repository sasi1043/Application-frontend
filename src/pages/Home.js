import React from 'react'
import './Grocify.css'
import hero1 from '../images/banner3.jpeg.png'
import hero2 from '../images/caros3.webp'
import hero3 from '../images/caros5.webp'
import store1 from '../images/aboutimg.webp'
import store2 from '../images/storeimg.webp'
import store3 from '../images/storeimg2.webp'
import offer1 from '../images/aadisale.webp'
import offer2 from '../images/diwalisale.webp'


function Home() {
  return (
    <div style={{
        padding:'20px',
        textAlign:'center'
    }}>



      {/*carousel starts*/}
      <div id="carouselExampleIndicators" className="carousel slide">
        <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className='carousel-inner'>
            <div className='carousel-item active'>
               <img style={{width:'100%' ,height:'300px',borderRadius:'20px'}} src={hero1} alt='Bannerimg'></img>
            </div>
            <div className='carousel-item'>
                <img style={{width:'1500px' ,height:'300px',borderRadius:'20px'}} src={hero2} alt='imagewindow'></img>
            </div>
            <div className='carousel-item'>
                <img style={{width:'100%' ,height:'300px',borderRadius:'20px'}} src={hero3} alt='imagewindow'></img>
            </div>
        </div>
        <button className='carousel-control-prev' type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className='carousel-control-prev-icon' aria-hidden="true"></span>
            <span className='visually-hidden'>Previous</span>
        </button>
        <button className='carousel-control-next' type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className='carousel-control-next-icon' aria-hidden="true"></span>
            <span className='visually-hidden'>Next</span>
        </button>
    </div>
    {/*carousel ends*/}

     

     {/*store images*/}
    <div className='container mt-5'>
        
       
        <div className='row'>
            
            <div className='col-md-4'>
                <h1 style={{marginLeft:'1px'}}>About the store</h1>
            <div id='carouselstore' className='carousel slide'>
        <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselstore" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselstore" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselstore" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className='carousel-inner'>
            <div className='carousel-item active'>
               <img className='img-fluid' src={store1}  alt='storeimage'></img>
            </div>
            <div class="carousel-item">
               <img className='img-fluid' src={store2} alt='storeimage'></img>
            </div>
            <div class="carousel-item">
                <img className='img-fluid' src={store3} alt='storeimg'></img>
            </div>
        </div>
        <button className='carousel-control-prev' type="button" data-bs-target="#carouselstore" data-bs-slide="prev">
            <span className='carousel-control-prev-icon' aria-hidden="true"></span>
            <span className='visually-hidden'>Previous</span>
        </button>
        <button className='carousel-control-next' type="button" data-bs-target="#carouselstore" data-bs-slide="next">
            <span className='carousel-control-next-icon' aria-hidden="true"></span>
            <span className='visually-hidden'>Next</span>
        </button>
    </div>
            </div>
            <span className='col-md-1'></span>

            <div className='col-md-7 mt-5'>
                
                <p style={{textAlign:'justify'}}>A grocery store is a retail shop that sells a wide range of food and household products. It typically offers fresh fruits, vegetables, dairy products, meat, packaged foods, beverages, cleaning supplies, and personal care items. Grocery stores are essential for daily life, providing convenient access to necessities for families and individuals. Some stores operate as small local shops, while others are large supermarkets with a variety of brands and product choices. Many modern grocery stores also offer online shopping and home delivery services. The layout is usually organized into sections to help customers find items easily. These stores play a crucial role in local communities by supporting food availability and often sourcing from local farmers and suppliers. In addition to food, some grocery stores also include bakeries, delis, or pharmacy sections, offering a one-stop shopping experience. Cleanliness, variety, affordability, and customer service are key factors that attract shoppers. Cleanliness, variety, affordability, and customer service are key factors that attract shoppers.Cleanliness, variety, affordability, and customer service are key factors that attract shoppers.</p>

            </div>
        </div>
        </div>
      {/*about the store ends */}


      {/*offers available starts */}
       <div className='container'>
      <h1 className='mt-5'> OFFERS AVAILABLE</h1>
     
         <div className='row'>
            <div className='col-md-8 mt-3'>
                <p style={{textAlign:'justify'}}>Celebrate the spirit of Aadi with our exclusive Aadi Sale and enjoy unbeatable discounts on all your daily essentials! From fresh fruits and vegetables to rice, pulses, oils, snacks, and personal care items — everything is available at special festive prices. Whether you're stocking up for the month or shopping for the week, this is the perfect time to save big on your grocery bills. Don’t miss out on exciting combo offers, buy-one-get-one deals, and flat discounts across your favorite brands. Visit our store or shop online to grab these limited-time Aadi offers before they’re gone. Celebrate smart, shop more, and save more this Aadi!</p>

            </div>
            <div className='col-md-4 mt-3'>
                <img className='img-fluid' style={{width:'400px',height:'200px'}} src={offer1} alt='offerimage'></img>
            </div>
         </div>

         <div className='row mt-5'>
            <div className='col-md-4 mt-2'>
              <img className='img-fluid' style={{width:'400px',height:'200px'}} src={offer2} alt='offerimage'></img>
            </div>
            <div className='col-md-8'>
                <p  style={{textAlign:'justify'}}>✨ Celebrate this Diwali with big savings and brighter shopping at our grocery store! Our Diwali Sale brings you exciting offers on everything you need — from premium dry fruits and festive sweets to cooking essentials, snacks, beverages, personal care, and cleaning products to get your home festive-ready. Enjoy special combo packs, buy-one-get-one offers, and flat discounts across top brands. Light up your home and your kitchen with the best quality at the best prices. Shop now and make your Diwali shopping joyful, affordable, and hassle-free. Limited period offers – only this festive season!</p>

            </div>
         </div>
         </div>
         <hr></hr>

         {/*offers available ends*/}


        {/*footer section start */}
         <div className="footer mt-3 bg-secondary">
      {/* <!-- row 1 starts --> */}
       <div className="container">
      <div class="row ">
        {/* <!-- column 1 --> */}
        <div className="col-md-4 mt-5">
          <h3>CONTACT</h3>
          <ul>
            <li className="mt-2">04295-226666</li>
            <li className="mt-2">04295-223775</li>
            <li className="mt-2">PH : 8654454696</li>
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

    

         

     </div>









    


     
  )
}

export default Home

