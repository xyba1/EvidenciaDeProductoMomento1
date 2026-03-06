import Sidebar from "../components/Sidebar"
import Card from "../components/Card"
import Banner from "../components/Banner"

function Services(){
    return(
        <main>
            <Sidebar/>
            <section className="container">
                <section className="banner">
                    <Banner></Banner>
                </section>
                <section className="cards">
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                </section>
            </section>
        </main>
    )
}

export default Services