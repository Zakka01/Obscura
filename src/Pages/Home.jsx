import Nav from "../Components/nav"
import Hero from "../Components/hero"

const Home = () => {

    return (
        <>
            <div className="px-12 lg:px-30 h-screen w-full flex flex-col gap-20 bg-(--bg)">
                <Nav/>
                <Hero/>
            </div>
        </>
    )
}


export default Home