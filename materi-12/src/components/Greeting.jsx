import { Component } from 'react';

class Greeting extends Component {
    render() {
        return (
            <div className="greeting">
                <p>Selamat datang di Panel Sesi Belajar!</p>
                <h1>Halo, {this.props.nama}!</h1>
                <p>Selamat belajar dan semoga sesi hari ini menyenangkan.</p>
            </div>
        );
    }
}

export default Greeting;