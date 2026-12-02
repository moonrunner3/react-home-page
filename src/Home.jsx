import Navbar from './navbar'
import Hero from './Hero'
import FeatureCard from './FeatureCard'
import Footer from './Footer'
import Aboutpage from './Aboutpage'

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />

       <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          What You Will Learn
        </h2>
     
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <FeatureCard
            title="Learn React"
            description="Understand React from the basics."
          />

          <FeatureCard
            title="Build Projects"
            description="Practise by building real applications."
          />

          <FeatureCard
            title="Get Job Ready"
            description="Develop practical development skills."
          />

          <FeatureCard
            title="Master JavaScript"
            description="Learn JavaScript through practical exercises."
          />

        </div>

      </section>
      <Aboutpage />
      <Footer />
    </div>
  )
};

export default Home;