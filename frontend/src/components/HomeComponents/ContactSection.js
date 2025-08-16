import React from 'react';
import ContactCard from './ContactCard';

const ContactSection = ({ title, contacts }) => {
  return (
    <div className="py-8">
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (<ContactCard key={index} name={contact.name} title={contact.title} email={contact.email} />))}
        </div>
    </div>
)};

export default ContactSection;