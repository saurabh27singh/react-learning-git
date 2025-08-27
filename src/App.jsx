import { useState } from "react"

import UserCard from "./components/UserCard"
import images from './assets/images.jpeg'
import MaharanaPratap from './assets/MaharanaPratap.jpeg'
import PrithviRaj from './assets/PrithviRaj.jpeg'

function App(props) {
  return (
    <div className="container">
      <UserCard name="Saurabh Singh" desc="desc1" image={images} />
      <UserCard name="Maharana Pratap" desc="desc2" image={MaharanaPratap} />
      <UserCard name="PrithviRaj Chauhan" desc="desc3" image={PrithviRaj} />
    </div>
  )
}

export default App