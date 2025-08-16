import React from 'react'
//import Card from '../components/HomeComponents/Card'
import ContactSection from '../components/HomeComponents/ContactSection';

const administration = [{
  name: "College Dean",
  title: "Dean's Office",
  email: "dean@albaha.edu",
},
{
  name: "Vice President",
  title: "Student Affairs",
  email: "vp.students@albaha.edu",
}
];

const maleAdvisors = [{
  name: "Dr. Tariq",
  title: "Academic Advisor",
  email: "tariq@albaha.edu",
},
{
  name: "Dr. Mokhtar",
  title: "Academic Advisor",
  email: "mokhtar@albaha.edu",
},
{
  name: "Dr. Saeed",
  title: "Academic Advisor",
  email: "saeed@albaha.edu",
},
{
  name: "Mr. Ali",
  title: "Academic Advisor",
  email: "ali@albaha.edu",
},
{
  name: "Mr. Rami",
  title: "Academic Advisor",
  email: "rami@albaha.edu",
},
{
  name: "Dr. Abdul Salam",
  title: "Academic Advisor",
  email: "abdulsalam@albaha.edu",
},
];

const femaleAdvisors = [
  {
    name: "Ms. Noura Al-Ghamdi",
    title: "Academic Advisor",
    email: "Noura@albaha.edu",
  },
  {
    name: "Ms. Widad Al-Zahrani",
    title: "Academic Advisor",
    email: "Widad@albaha.edu",
  },
  {
    name: "Dr. Kholoud Abdul Hamid",
    title: "Academic Advisor",
    email: "Kholoud@albaha.edu",
  },
  {
    name: "Dr. Alaa Abbas",
    title: "Academic Advisor",
    email: "Alaa@albaha.edu",
  }
];

const eServices = [
  {
    name: "Student Affairs Department",
    title: "Academic Advisor",
    email: "sf@albaha.edu",
  },
  {
    name: "Financial Affairs",
    title: "Academic Advisor",
    email: "fa@albaha.edu",
  },
  {
    name: "E-Services",
    title: "Technical Support",
    email: "support@albaha.edu",
  }
];

export default function Service() {
  return (
    <>
      <div className="relative h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80')" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
        </div>

        <div className="relative container mx-auto h-full flex items-center">
          <div className="max-w-2xl text-white animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">Welcome to Al-Baha Private college of Science</h1>
            <h2 className="text-xl opacity-90">Empowering the future through excellence</h2>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ContactSection title="Administration" contacts={administration} />
        <ContactSection title="Male Academic Advisors" contacts={maleAdvisors} />
        <ContactSection title="Female Academic Advisors" contacts={femaleAdvisors} />
        <ContactSection title="E-Services" contacts={eServices} />
      </div>
    </>
  )
};
