"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./HomeGroupsPage.module.css"; // Import the CSS Module
import {
  Users,
  Plus,
  Search,
  MapPin,
  Calendar,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function HomeGroupsPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const features = [
    {
      icon: Users,
      title: "Connect with Community",
      description:
        "Build meaningful relationships with people in your neighborhood",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Heart,
      title: "Grow Together",
      description:
        "Share experiences, support each other, and grow spiritually",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: Calendar,
      title: "Regular Meetings",
      description: "Weekly gatherings that fit your schedule and lifestyle",
      color: "from-indigo-500 to-purple-600",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Animated Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fget.pxhere.com%2Fphoto%2Fsunset-waters-dawn-bridge-pier-sea-reflection-beach-dusk-sky-panorama-coast-lake-sun-landscape-baltic-sea-germany-evening-evening-sun-mood-abendstimmung-evening-sky-nature-twilight-royalty-free-cloud-horizon-sunrise-morning-water-sunlight-wood-calm-dock-boardwalk-ocean-meteorological-phenomenon-afterglow-1433515.jpg&f=1&nofb=1&ipt=67aca07a65052a57bae0f15355af970568060edf22a11e780c06022b0eaf724e"
            alt="Community gathering"
            fill
            className={`w-full h-full object-cover transition-transform duration-[3000ms] ease-out ${
              isVisible ? "scale-100" : "scale-110"
            }`}
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-purple-900/50 to-slate-900/80"></div>

        {/* Animated Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
          {/* Icon Badge */}
          <div
            className={`mb-6 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-10"
            }`}
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur-xl opacity-75 animate-pulse"></div>
              <div className="relative p-4 bg-gradient-to-br from-cyan-400/20 via-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-2xl border border-white/20">
                <Users className="w-12 h-12 text-cyan-400" />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Home Groups
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-4 text-lg sm:text-xl lg:text-2xl text-gray-200 max-w-3xl transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Connect with your community, grow in faith, and build lasting
            friendships
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <button className="group relative px-8 py-4 overflow-hidden rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 transition-transform duration-300 group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Find a Home Group</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="group px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300 hover:scale-105">
              <span className="flex items-center space-x-2">
                <Plus className="w-5 h-5" />
                <span>Create a Home Group</span>
              </span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`absolute bottom-10 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <div className="flex flex-col items-center space-y-2 animate-bounce">
              <span className="text-white/60 text-sm">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
                <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-500/20 backdrop-blur-sm rounded-full border border-purple-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300 font-medium">
                Why Join a Home Group?
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Experience Community Like Never Before
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover the benefits of being part of a caring, supportive
              community
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 ${styles.fadeInUp}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl mb-6 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-12 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-cyan-500 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
            </div>

            <div className="relative text-center">
              <MapPin className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Find a home group near you or start your own today. Join a
                community that cares.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all duration-300">
                  <span className="flex items-center space-x-2">
                    <Search className="w-5 h-5" />
                    <span>Browse Home Groups</span>
                  </span>
                </button>

                <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-semibold border border-white/30 hover:bg-white/20 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
