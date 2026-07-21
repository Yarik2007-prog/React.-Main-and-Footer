import { Component } from "react";
import Header from "./components/Header/Header.jsx";
import Main from "./components/Main/Main.jsx";
import Footer from "./components/Footer/Footer.jsx";
import "./App.css";

class App extends Component {
    state = {
        actors: [
            "Marlon Brando",
            "Al Pacino",
            "James Caan",
            "Richard Castellano",
            "Robert Duvall",
            "Diane Keaton",
            "Talia Shire",
        ],
    };

    render() {
        return (
            <>
                <Header />
                <Main 
                actors={this.state.actors} 
                />
                <Footer />
            </>
        );
    }
}
export default App;
