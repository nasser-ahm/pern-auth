

const Home = ({user}) => {
  return (
    <div className="flex min-h-[80vh] justify-center items-center">
      {user ?
      (
        <h1 className="text-black font-bold">hello , {user.name} welcome</h1>
      ) :
      (
        <span>hello u need to log in to your account</span>
      )}
    </div>
  )
}

export default Home
