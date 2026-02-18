const Nav = () => {
  return (
    <div className="flex items-center justify-between m-4">
      <div>
        <img className="w-25 " src="https://imgs.search.brave.com/TIUHQpW5J4b2-b5utkkL0-6MKQ9Un5delY5tMYyB6oU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi93ZWIt/MTgzMjgyMzg4Lmpw/Zw" alt="logo" />
      </div>
      <div className="flex items-center justify-between gap-8 cursor-pointer ">
        <h4 className="hover:text-blue-400">MENU</h4>
        <h4 className="hover:text-blue-400">LOCATION</h4>
        <h4 className="hover:text-blue-400">ABOUT</h4>
        <h4 className="hover:text-blue-400">CONTACT</h4>
      </div>
      <div>
        <button className="border border-white rounded p-1 bg-red-500">LOGIN</button>
      </div>
    </div>
  )
}

export default Nav

