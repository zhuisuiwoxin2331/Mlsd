const Card = ({ children, className = '', bgColor = 'bg-white' }) => {
  return (
    <div className={`${bgColor} rounded-2xl shadow-sm p-4 animate-fade-in ${className}`}>
      {children}
    </div>
  )
}

export default Card
