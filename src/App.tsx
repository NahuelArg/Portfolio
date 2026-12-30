import { About, Contact, Experience, Hero, NavBar, Works } from "./components";

const App = () => (
    <>
        <NavBar />
        <div className="mx-auto max-w-5xl px-4 pb-24 sm:px-8">
            <Hero />
            <main>
                <Works />
                <Experience />
                <About />
                <Contact />
            </main>
        </div>
    </>
);

export default App;
