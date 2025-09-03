import { Canvas } from "@react-three/fiber";
import { Vase } from "./components/Vase";
import { AdaptiveDpr, BakeShadows, Bvh, Float, OrbitControls, Preload, SpotLight } from "@react-three/drei";
import { Suspense } from "react";

function App() {
  return (
    <Canvas className='dark w-full max-h-[1000px] md:max-h-full ' camera={{ position: [0.5, 0, 6.3], fov: 100  }}>
    <SpotLight
color={'#134775'}
intensity={500.3 }
distance={75}
angle={0.28}
decay={0.88}
penumbra={0.4}
position={[11, 15, 1]}
castShadow={true}
/> 
       <ambientLight/>


     <Suspense fallback={null}>
       <Bvh firstHitOnly>
         <Float
           speed={2}
           rotationIntensity={0.5}
           floatIntensity={0.5}
           floatingRange={[1, 2]}
         >
           <OrbitControls/>
           
           <Vase/>

     
         </Float>
       </Bvh>
       <BakeShadows />
       <Preload all />
       <AdaptiveDpr pixelated />
     </Suspense>
   </Canvas>
  );
}

export default App;
