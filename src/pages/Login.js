import React from 'react'
import Glogo from '../images/titleicon.png'

function Login() {
  return (
    <div style={{
        padding:'20px',
        textAlign:'center'
    }}>
      
   
   <div className='container loginform mt-3 img-fluid' style={{maxWidth:'450px'}}>
        
        <h5 className='logintxt'> Welcome Back! <br></br> Sign in to order fresh groceries</h5>
        
        <img className='cart-img mt-3' src={Glogo} alt='icon'></img>

        <h3 className='mt-3'>LOGIN HERE</h3>
        <div className='form-floating mb-3 mt-3'>
            <input type='text' className='form-control mb-2' id='floatingInput' placeholder='Email' required></input>
            <label for="floatingInput">Email address</label>
        </div>
        <div className='form-floating'>
            <input type='password' className='form-control mb-2' id='floatingPassword' placeholder='Password' required></input>
            <label for='floatingPassword'>Password</label>

        <p className='mt-2 forgotpass'>Forgot Password?</p>
            <button type='button' className='btn btn-primary btn-reg img-fluid'>LOGIN</button>

            <div className='text-dark text-opacity-50 mt-2 mb-2'>OR</div>

            {/* <!-- Button trigger modal --> */}
<button type='button' className='btn btn-primary btn-reg img-fluid mb-5'  data-bs-toggle='modal' data-bs-target='#exampleModal'>REGISTER</button>

        </div>
    </div>

   {/* <!-- Modal For registration--> */}
<div
      className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel"  aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">

          {/* Modal Header */}
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel"> REGISTER </h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal"  aria-label="Close" ></button>
          </div>

          {/* Modal Body with Form */}
          <div className="modal-body">
            <form style={{ maxWidth: '800px' }}>

              <label for="name" className="form-label" style={{paddingRight:'500px'}}>NAME</label>
              <input type="text" className="form-control" name="name" id="name" placeholder="Enter Your Name" required />

              <label for="phone" className="form-label" style={{paddingRight:'340px'}}>PHONE NUMBER</label>
              <input type="number" className="form-control" name="phon" id="phone" placeholder="Enter Your PHONE Number" required/>

              <label for="email" className="form-label" style={{paddingRight:'500px'}}>EMAIL</label>
              <input type="email" className="form-control" name="email" id="email" placeholder="Enter Your EMAIL" required/>

              <label for="age" className="form-label" style={{paddingRight:'500px'}}>AGE</label>
              <input type="number" className="form-control" name="age" id="age" placeholder="Enter your age" required/>

              <label for="description" className="form-label" style={{paddingRight:'500px'}}>ADDRESS</label>
              <textarea name="description" className="form-control" id="description" rows="3"></textarea>

              <button className="btn btn-success mt-5">SUBMIT</button>
            </form>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" className="btn btn-primary">Save changes</button>
          </div>
        </div>
      </div>
    </div>



    </div>
    
  )
}

export default Login
