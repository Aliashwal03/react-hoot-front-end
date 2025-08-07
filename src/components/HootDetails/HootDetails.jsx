import { useParams } from 'react-router-dom'
import { useEffect } from 'react'

const HootDetails = () => {

  const { hootId } = useParams()
  
  useEffect(() => {
    // fetch a single hoot
    const fetchHoot = async () => {
      // call the hoot service
    }
    fetchHoot()
  }, [])

  return (
    <main>
      Hoot Details
      <br/>
      {hootId}
    </main>
  )
}

export default HootDetails