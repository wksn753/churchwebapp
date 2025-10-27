"use client";

import React, { useState, useEffect } from "react";
import {
  Music,
  Clock,
  MapPin,
  Calendar,
  Users,
  Heart,
  Mic2,
  Radio,
  Coffee,
  Baby,
  Headphones,
  Play,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

export default function WorshipPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const services = [
    {
      icon: Sun,
      name: "Morning Worship",
      time: "9:00 AM",
      description: "Traditional worship service with hymns and choir",
      color: "from-amber-500 to-orange-600",
      features: ["Choir Performance", "Traditional Hymns", "Family Friendly"],
    },
    {
      icon: Music,
      name: "Contemporary Service",
      time: "11:00 AM",
      description: "Modern worship with live band and uplifting songs",
      color: "from-blue-500 to-cyan-600",
      features: ["Live Worship Band", "Modern Songs", "Engaging Message"],
    },
    {
      icon: Moon,
      name: "Evening Service",
      time: "6:00 PM",
      description: "Intimate worship and deeper Bible teaching",
      color: "from-indigo-500 to-purple-600",
      features: ["Acoustic Worship", "In-Depth Teaching", "Prayer Time"],
    },
  ];

  const whatToExpect = [
    {
      icon: Clock,
      title: "Service Length",
      description:
        "Services are approximately 90 minutes with worship, message, and prayer",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: Users,
      title: "Warm Welcome",
      description:
        "Our greeters will help you find your way and answer any questions",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Coffee,
      title: "Refreshments",
      description:
        "Enjoy coffee, tea, and light refreshments before and after services",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: Baby,
      title: "Kids Ministry",
      description: "Safe, fun, and engaging programs for children of all ages",
      color: "from-rose-500 to-red-600",
    },
  ];

  const worshipTeam = [
    {
      icon: Mic2,
      title: "Worship Leaders",
      description:
        "Passionate leaders guiding us into God's presence through song",
    },
    {
      icon: Music,
      title: "Musicians",
      description:
        "Talented instrumentalists creating beautiful worship atmospheres",
    },
    {
      icon: Headphones,
      title: "Tech Team",
      description: "Excellence in sound, lights, and media to enhance worship",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
      {/* Hero Section */}
      <div className="relative w-full min-h-screen overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950">
            {/* Animated Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-30 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600 rounded-full blur-3xl opacity-20 animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>
        </div>

        {/* Musical Notes Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-6xl text-white"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              ♪
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center py-20">
          {/* Icon Badge */}
          <div
            className={`mb-8 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-10"
            }`}
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl blur-2xl opacity-75 animate-pulse"></div>
              <div className="relative p-6 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-xl rounded-3xl border-2 border-white/30 shadow-2xl">
                <Music className="w-16 h-16 text-pink-300" />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-8xl font-extrabold text-white mb-6 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent drop-shadow-2xl">
              Experience Worship
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-6 text-xl sm:text-2xl lg:text-3xl text-gray-200 max-w-4xl leading-relaxed transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Join us as we lift our voices in praise and encounter God&apos;s presence
            together
          </p>

          {/* Bible Verse */}
          <div
            className={`mt-10 px-10 py-6 bg-white/10 backdrop-blur-xl rounded-2xl border-2 border-white/20 max-w-3xl shadow-2xl transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-gray-200 italic text-lg sm:text-xl leading-relaxed">
              &quote;Sing to the LORD a new song; sing to the LORD, all the earth.
              Sing to the LORD, praise his name; proclaim his salvation day
              after day.&quote;
            </p>
            <p className="text-pink-300 font-bold mt-3 text-lg">Psalm 96:1-2</p>
          </div>

          {/* Service Times Quick Info */}
          <div
            className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 transition-all duration-1000 delay-600 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center space-x-3 px-8 py-4 bg-purple-500/20 backdrop-blur-md rounded-2xl border border-purple-400/30">
              <Calendar className="w-6 h-6 text-purple-300" />
              <div className="text-left">
                <p className="text-purple-300 text-sm font-semibold">
                  Every Sunday
                </p>
                <p className="text-white font-bold">
                  9:00 AM | 11:00 AM | 6:00 PM
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 px-8 py-4 bg-blue-500/20 backdrop-blur-md rounded-2xl border border-blue-400/30">
              <MapPin className="w-6 h-6 text-blue-300" />
              <div className="text-left">
                <p className="text-blue-300 text-sm font-semibold">Location</p>
                <p className="text-white font-bold">123 Faith Street</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <button className="group relative px-10 py-5 overflow-hidden rounded-2xl font-bold text-white transition-all duration-300 hover:scale-105 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center space-x-2 text-lg">
                <Play className="w-5 h-5" />
                <span>Watch Online</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </span>
            </button>

            <button className="group px-10 py-5 bg-white/10 backdrop-blur-xl text-white rounded-2xl font-bold border-2 border-white/40 hover:bg-white/20 hover:border-white/60 transition-all duration-300 hover:scale-105 text-lg">
              <span className="flex items-center space-x-2">
                <Radio className="w-5 h-5" />
                <span>Live Stream Info</span>
              </span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`mt-16 transition-all duration-1000 delay-900 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <div className="flex flex-col items-center space-y-2 animate-bounce">
              <span className="text-white/60 text-sm">Explore Services</span>
              <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
                <div className="w-1.5 h-3 bg-pink-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Times Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-purple-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-purple-500/20 backdrop-blur-sm rounded-full border border-purple-500/30 mb-6">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-purple-300 font-semibold text-lg">
                Sunday Services
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Choose Your Service
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Three unique worship experiences designed to meet you where you
              are
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden"
                style={{
                  animation: "fadeInUp 0.8s ease-out forwards",
                  animationDelay: `${index * 0.2}s`,
                  opacity: 0,
                }}
              >
                <div className="relative p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl h-full">
                  {/* Gradient Background Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
                  ></div>

                  <div className="relative">
                    {/* Icon */}
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl mb-6 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl`}
                    >
                      <service.icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Service Name */}
                    <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                      {service.name}
                    </h3>

                    {/* Time */}
                    <div
                      className={`inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${service.color} bg-opacity-20 rounded-full mb-6`}
                    >
                      <Clock className="w-4 h-4 text-white" />
                      <span className="text-white font-bold">
                        {service.time}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6 text-lg">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full`}
                          ></div>
                          <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What to Expect Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-950 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-pink-500/20 backdrop-blur-sm rounded-full border border-pink-500/30 mb-6">
              <Heart className="w-5 h-5 text-pink-400" />
              <span className="text-pink-300 font-semibold text-lg">
                First Time?
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              What to Expect
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We want you to feel comfortable and welcomed from the moment you
              arrive
            </p>
          </div>

          {/* Expectation Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatToExpect.map((item, index) => (
              <div
                key={index}
                className="group relative p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105"
                style={{
                  animation: "fadeInUp 0.8s ease-out forwards",
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0,
                }}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl mb-6 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-xl`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Worship Team Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-indigo-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500/20 backdrop-blur-sm rounded-full border border-blue-500/30 mb-6">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-blue-300 font-semibold text-lg">
                Get Involved
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Join the Worship Team
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Use your gifts to lead others in worship and glorify God
            </p>
          </div>

          {/* Team Roles */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {worshipTeam.map((role, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                  <role.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {role.title}
                </h3>

                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {role.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all duration-300 text-lg">
              <span className="flex items-center space-x-2">
                <Mic2 className="w-5 h-5" />
                <span>Apply to Join</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-950 to-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="relative p-16 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 backdrop-blur-2xl rounded-[3rem] border-2 border-white/20 overflow-hidden shadow-2xl">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute -bottom-20 -right-20 w-60 h-60 bg-pink-500 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>

            <div className="relative text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mb-8 shadow-xl">
                <Music className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Come Worship With Us
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Experience the power of collective praise and feel the presence
                of God in our midst. All are welcome.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all duration-300 text-lg">
                  <span className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Plan Your Visit</span>
                  </span>
                </button>

                <button className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold border-2 border-white/40 hover:bg-white/20 hover:border-white/60 transition-all duration-300 text-lg">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}
