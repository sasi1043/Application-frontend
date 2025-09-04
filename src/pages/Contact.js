import React from 'react'

function Contact() {
  return (
    <div style={{

        padding:'20px',
        textAlign:'center'
    }}>
      

      <div class="container-fluid">

  {/* <!-- Feedback --> */}

<div className="container mb-5 mt-4">
<h1 style={{marginLeft:'-30px'}}>Give your feedback</h1>

<form className="container " style={{maxWidth:'600px'}}>
    <label for="name" className="form-label mt-3">NAME</label>
    <input type="text" className="form-control" name="namec" id="namec" required></input>

    
    <label for="description" className="form-label mt-4">SUGGESTIONS</label>
    <textarea name="description" className="form-control" id="descriptioin" cols="5" rows="5" required></textarea>

    <button className="btn btn-success mt-3 mb-2">SUBMIT</button>
</form>
</div>
</div>


{/* <!-- Accordian for user experience --> */}
    
    <div className="container mt-3 mb-" style={{maxWidth:'900px'}}>
      <h2 className="mb-2">How Can We Help You?</h2>
    <div className="accordion accordion-flush" id="accordionFlushExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Why is my order not showing up in my account?
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body">If you've forgotten your password, click on the “Forgot Password” link on the login page and follow the instructions to reset it. Sometimes, OTP or verification emails may take a little while — be sure to check your spam or junk folder, and you can also request a new OTP. <code>.accordion-flush</code> class. This is the first item’s accordion body.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Why is my account locked or temporarily disabled?
      </button>
    </h2>
    <div id="flush-collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body">Your account may be locked or temporarily disabled for a few reasons. The most common causes are too many incorrect login attempts, which can trigger a security lockout to protect your information, or unusual activity that violates our platform’s policies.<code>.accordion-flush</code> class. This is the second item’s accordion body. Let’s imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
       How do I update my address or personal details?
      </button>
    </h2>
    <div id="flush-collapseThree mb-5" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body ">To update your address or personal details, log in to your account and go to the “Account Settings” or “Profile” section. There, you’ll find options to edit your name, phone number, email, and saved addresses. Simply make the necessary changes and click “Save” or “Update” to confirm <code>.accordion-flush</code> class. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div>

</div>
{/* <!-- accodian ends --> */}

     {/*footer section start */}
         <div className="footer mt-5 bg-secondary">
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

export default Contact

