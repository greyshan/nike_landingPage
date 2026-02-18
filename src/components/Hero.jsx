import shoe from "../assets/nike-shoe.png"
export const Hero = () => {
  return (
    <div className="flex items-center justify-evenly m-8">
        <div className="flex flex-col items-start" >
            <h1 className="text-7xl font-bold  ml-10">YOUR FEET <br />DESERVE <br /> THE BEST</h1>
            <p className="text-xl mt-4 ml-10">YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.</p>
            <div className="mt-4  ml-10">
                <button className="border border-white rounded p-2 bg-red-500  mr-5">Shop Now</button>
            <button className="border border-black rounded p-2 bg-white text-black">Category</button>
            </div>
        </div>
        <div>
            <img className="w-400 h-auto shadow shadow-white " src={shoe} alt="shoe image" />
        </div>
    </div>
  )
}

