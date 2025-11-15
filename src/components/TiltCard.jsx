import Tilt from 'react-parallax-tilt'

const TiltCard = ({ children, className = '', options = {} }) => {
  const defaultOptions = {
    tiltMaxAngleX: 15,
    tiltMaxAngleY: 15,
    perspective: 1000,
    scale: 1.05,
    transitionSpeed: 1000,
    gyroscope: false,
    ...options,
  }

  return (
    <div className={className}>
      <Tilt {...defaultOptions}>
        {children}
      </Tilt>
    </div>
  )
}

export default TiltCard

