import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Component } from 'react';

class MainLayout extends Component {
    render() {
        return (
            <div>
                <Header />
                {this.props.children}
                <Footer />
            </div >
        );
    }
}

export default MainLayout;