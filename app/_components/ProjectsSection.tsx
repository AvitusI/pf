import Image from "next/image";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

// Import project images
//import socialNetworkApp from "@/assets/social-network-app.jpeg";
//import musicPlayerApp from "@/assets/music-player-app.png";
//import realEstateApp from "@/assets/real-estate-app.png";
//import ticketBookingApp from "@/assets/ticket-booking-app.png";
//import restaurantSharingApp from "@/assets/restaurant-sharing-app.png";
//import aiRestaurantApp from "@/assets/ai-restaurant-app.png";

const projects = [
  {
    title: "Social Network Platform",
    description: "Full-featured social media platform with real-time messaging, post sharing, and user interactions built with the MERN stack.",
    image: "/assets/social-network-app.jpeg",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "AWS EC2"],
    category: "Web Development",
    color: "from-blue-500 to-blue-600"
  },
  {
    title: "Music Player App",
    description: "Feature-rich Android music player with playlist management, offline playback, and modern Material Design interface.",
    image: "/assets/music-player-app.png",
    technologies: ["Kotlin", "Jetpack Compose", "Room", "ExoPlayer"],
    category: "Android Development",
    color: "from-green-500 to-green-600"
  },
  {
    title: "Real Estate Platform",
    description: "Comprehensive real estate application with property listings, advanced search filters, and map integration.",
    image: "/assets/real-estate-app.png",
    technologies: ["Kotlin", "Google Maps API", "Room", "Retrofit"],
    category: "Android Development", 
    color: "from-emerald-500 to-emerald-600"
  },
  {
    title: "Ticket Booking System",
    description: "Event ticket booking application with seat selection, payment integration, and QR code generation.",
    image: "/assets/ticket-booking-app.png",
    technologies: ["Kotlin", "Payment Gateway", "QR Code", "Push Notifications"],
    category: "Android Development",
    color: "from-purple-500 to-purple-600"
  },
  {
    title: "Restaurant Discovery App",
    description: "iOS app for discovering and sharing restaurant experiences with location-based recommendations and social features.",
    image: "/assets/restaurant-sharing-app.png",
    technologies: ["SwiftUI", "Core Location", "CloudKit", "MapKit"],
    category: "iOS Development",
    color: "from-orange-500 to-orange-600"
  },
  {
    title: "AI Restaurant Assistant",
    description: "Intelligent restaurant mobile application with AI-powered menu recommendations and automated ordering system.",
    image: "/assets/ai-restaurant-app.png",
    technologies: ["LangChain", "FastAPI", "SwiftUI", "Agentic AI", "Firebase"],
    category: "AI Development",
    color: "from-yellow-500 to-yellow-600"
  }
];

const ProjectsSection = () => {
  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of applications built across different platforms and technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="overflow-hidden hover-lift shadow-card border-border/50 transition-smooth group grid grid-cols-1 lg:grid-cols-2"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col justify-center">
              <div className="mb-3">
                <Badge
                  variant="secondary"
                  className={`bg-gradient-to-r ${project.color} text-white border-0`}
                >
                  {project.category}
                </Badge>
              </div>

              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-smooth">
                {project.title}
              </h3>

              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>

              
            </div>
          </Card>

          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;