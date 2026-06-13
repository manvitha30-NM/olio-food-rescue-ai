
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Gamification from '@/components/Gamification';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import FoodCard from '@/components/FoodCard';

// Sample data for food listings
const featuredFood = [
  {
    id: "1",
    title: "Homemade Pasta & Sauce",
    description: "Freshly made pasta with tomato sauce. Enough for 3-4 people. Made today, needs to be picked up by tonight.",
    image: "https://images.unsplash.com/photo-1455279032140-5a6ff0a8dba7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "0.8 miles",
    time: "Posted 1 hour ago",
    donor: "Maria S.",
    location: "West Village"
  },
  {
    id: "2",
    title: "Catering Leftovers - Sandwiches",
    description: "Assorted sandwiches from a canceled meeting. All wrapped individually. About 10 sandwiches available.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "1.2 miles",
    time: "Posted 2 hours ago",
    donor: "Office Central",
    location: "Downtown"
  },
  {
    id: "3",
    title: "Fresh Fruit Basket",
    description: "Assorted fruits including apples, oranges, and bananas. Too much for my family to eat before they go bad.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "0.4 miles",
    time: "Posted 3 hours ago",
    donor: "James T.",
    location: "Eastside"
  },
  {
    id: "4",
    title: "Homemade Vegetable Soup",
    description: "Hearty vegetable soup made with organic produce. About 2 quarts available, enough for 4-6 servings.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "0.6 miles",
    time: "Posted 45 minutes ago",
    donor: "Samantha K.",
    location: "Chelsea"
  },
  {
    id: "5",
    title: "Bakery Items - Bread and Pastries",
    description: "Assorted bread and pastries from our bakery. End of day items that are still fresh but we can't sell tomorrow.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "0.7 miles",
    time: "Posted 2 hours ago",
    donor: "The Daily Bread",
    location: "North End"
  },
  {
    id: "6",
    title: "Organic Vegetable Garden Surplus",
    description: "Fresh zucchini, tomatoes, and cucumbers from my garden. More than I can use and freshly picked today.",
    image: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    distance: "2.1 miles",
    time: "Posted 4 hours ago",
    donor: "Green Thumb Amy",
    location: "Suburbs"
  }
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <HowItWorks />
        
        <section className="py-12 bg-olio-beige-light">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Available Near You</h2>
              <Link to="/nearby-food">
                <Button variant="outline" className="border-olio-green text-olio-green hover:bg-olio-green-light hover:text-white">
                  View All
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredFood.slice(0, 6).map((food) => (
                <FoodCard key={food.id} {...food} />
              ))}
            </div>
          </div>
        </section>
        
        <Gamification />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ready to Make a Difference?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of others who are reducing food waste and helping feed communities.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/signup">
                <Button className="bg-olio-green text-white hover:bg-olio-green-dark px-8 py-6 text-lg">
                  Sign Up Now
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="border-olio-green text-olio-green hover:bg-olio-green-light hover:text-white px-8 py-6 text-lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
