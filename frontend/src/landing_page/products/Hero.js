import React from 'react';

function Hero() {
    return ( 
        <div className= 'container text-center mt-5 border-bottom mb-5'>
            <h1>Technology</h1>
            <h3 className= 'text-muted mt-3 fs-4'>Sleek, modern and intuitive trading platforms</h3>
            <p className='mt-3 mb-5'>Check out our <a href= "#" style={{textDecoration: 'none'}}>investment offerings<i class="fa-sharp fa-solid fa-arrow-right-long"></i></a></p>

        </div>
     );
}

export default Hero;