import { Component } from "react";
import logo from "../../assets/img/logo.png";
import "./Header.css";

export class Header extends Component {
    render() {
        return (
            <header>
                <div className="logo">
                    <img src={logo} alt="logo" width={"150px"} />
                </div>
            </header>
        );
    }
}

export default Header;
