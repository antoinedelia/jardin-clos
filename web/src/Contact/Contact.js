import React from 'react';
import './Contact.css';
import MainLayout from '../MainLayout/MainLayout';

function Contact() {
    return (
        <MainLayout>
            <div>
                <h1>Contact Us</h1>
                <p>Email: info@guesthouse.com</p>
                <p>Phone: +1 (555) 555-5555</p>
                <p>Address: 123 Main St, Anytown USA</p>
            </div>
        </MainLayout>
    );
}

export default Contact;
