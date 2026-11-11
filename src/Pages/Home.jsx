import Nav from "../Componenets/nav"
import Hero from "../Componenets/hero"

const Home = () => {

    return (
        <>
            <div className="px-12 lg:px-30 h-screen w-full flex flex-col gap-20">
                <Nav/>
                <Hero/>
            </div>
        </>
    )
}


export default Home