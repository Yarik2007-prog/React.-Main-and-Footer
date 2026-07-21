import { Component } from "react";
import poster from "../../assets/img/vito.jpg";
import "./Main.css";

export class Main extends Component {
    render() {
        const actors = this.props.actors;
        return (
            <main>
                <article className="poster-and-info">
                    <div className="elem-of-info">
                        <h1>The Godfather</h1>
                        <img
                            className="poster"
                            src={poster}
                            alt="poster"
                            width={"350px"}
                        />
                    </div>
                    <div className="elem-of-info">
                        <h3>Information</h3>

                        <div className="list-info">
                            <ul>
                                <li>Country:</li>
                                <li>Studio:</li>
                                <li>Genre:</li>
                                <li>Directed by:</li>
                                <li>Year of release:</li>
                            </ul>
                            <ul>
                                <li>USA</li>
                                <li>Paramount Pictures</li>
                                <li>crime drama, gangster film</li>
                                <li>Francis Ford Coppola</li>
                                <li>1972</li>
                            </ul>
                        </div>

                        <div className="story">
                            <h3>Story</h3>
                            <p>
                                The crime saga tells about the powerful Sicilian
                                Corleone clan in New York. When the patriarch of
                                the family, Don Vito Corleone, refuses to
                                participate in the drug business, an attempt is
                                made on him. This leads to a bloody clan war. As
                                a result, the youngest son Michael, who
                                initially did not want to be associated with the
                                mafia, is forced to take the reins of government
                                into his own hands and turns into a ruthless
                                leader
                            </p>
                        </div>

                        <div className="cast">
                            <h3>Cast</h3>
                            <ul>
                                {actors.map((elem) => {
                                    return <li key={elem}>{elem}</li>;
                                })}
                            </ul>
                        </div>
                    </div>
                </article>
            </main>
        );
    }
}

export default Main;
