import React, { useRef } from 'react'
import Particles from './Particles'

function App() {
  const parentContainerRef = useRef(null);

  return (
    <div ref={parentContainerRef} className='w-full h-screen relative bg-black flex justify-center items-center'>
      <div className='absolute inset-0 w-full h-full'>
        <Particles
          particleColors={["#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
          parentContainerRef={parentContainerRef}
        />
      </div>
      <div className='absolute flex flex-col justify-center items-center z-10'>
        <h1 className='text-white text-4xl font-bold'>Hello World!</h1>
      </div>
    </div>
  )
}

export default App