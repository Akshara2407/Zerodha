import React from 'react';

function Education() {
    return ( 
         <div className='container mt-5'>
            <div className='row'>
               
                
                <div className='col-6'>
                    <img src='media\images\education.svg' alt="Education" className='img-fluid' style= {{width: '70%'}} />

                </div>
                    
                        
                        <div className='col-6' >
                            <h1 className= 'mb-3 fs-2'>Free and open market education</h1>
                            <p>Varsity, the largest online stock mrket education book in the world covering everything from the basics to advanced trading. </p>
                            <a href="#" style={{textDecoration: 'none'}}>Versity <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>
                            <p className= 'mt-5'>TradingQ&A, the most active trading and investment community in india for all ypur market and related queries. </p>
                            <a href="#" style={{textDecoration: 'none'}}>TradingQ&A <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>
                        </div>
                   

                </div>
            </div>

       
     );
}

export default Education;