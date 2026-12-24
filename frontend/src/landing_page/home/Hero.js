
import React from 'react';

function Hero() {
    return ( 
       <div className='container p-5 mb-5'>
           <div className='row text-center'>
                <img src='media/images/homeHero.png' alt="Online stock trading platform" className='mb-5'/>

                <h1 className='mt-3'>Invest in everything</h1>

                <p>Online platform to invest in stocks, derivatives, mutual funds and more</p>

                <p className="text-muted small">
                    This is a student-built educational project and is not affiliated with or endorsed by Zerodha.
                </p>

                <button className="p-2 btn btn-primary fs-5 mb-5" style={{width:"20%", margin:"0 auto"}}>
                    Signup Now
                </button>
           </div>
       </div>
     );
}

export default Hero;
