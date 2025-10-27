"use client";

import React, { useState, useEffect } from "react";

import {
  Heart,
  Users,
  Book,
  Church,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Music,
  Compass,
} from "lucide-react";
import Image from "next/image"; // Added

export default function ChurchHomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const features = [
    {
      icon: Music,
      title: "Worship Services",
      description:
        "Join us for spirit-filled worship every Sunday morning and evening",
      color: "from-amber-500 to-orange-600",
      link: "/worship",
    },
    {
      icon: Users,
      title: "Home Groups",
      description:
        "Connect with others in intimate fellowship throughout the week",
      color: "from-cyan-500 to-blue-600",
      link: "/groups",
    },
    {
      icon: Book,
      title: "Bible Study",
      description:
        "Dive deeper into God's Word with guided teachings and discussions",
      color: "from-purple-500 to-pink-600",
      link: "/bible-study",
    },
    {
      icon: Heart,
      title: "Outreach",
      description:
        "Make a difference in our community through service and love",
      color: "from-rose-500 to-red-600",
      link: "/outreach",
    },
  ];

  const serviceInfo = [
    {
      icon: Clock,
      label: "Sunday Services",
      value: "9:00 AM & 11:00 AM",
    },
    {
      icon: Calendar,
      label: "Mid-Week Service",
      value: "Wednesday 7:00 PM",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "123 Faith Street, Your City",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 min-h-screen">
      {/* Hero Section */}
      <div className="relative w-full min-h-screen overflow-hidden">
        {/* Background Image + Dark Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Grace Community Church - Worship & Community"
            fill
            priority
            unoptimized
            className="object-cover"
          />

          {/* Dark overlay to preserve text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-indigo-900/80 to-slate-900/90" />
        </div>

        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Animated Light Rays */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-amber-400 via-transparent to-transparent transform -skew-x-12 animate-pulse"></div>
          <div
            className="absolute top-0 left-2/4 w-1 h-full bg-gradient-to-b from-blue-400 via-transparent to-transparent transform skew-x-12 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-0 left-3/4 w-1 h-full bg-gradient-to-b from-purple-400 via-transparent to-transparent transform -skew-x-6 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center py-20">
          {/* Church Icon */}
          <div
            className={`mb-8 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-10"
            }`}
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-75 animate-pulse"></div>
              <div className="relative p-6 bg-gradient-to-br from-amber-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl border-2 border-white/30">
                <Church className="w-16 h-16 text-amber-300" />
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
            <span className="bg-gradient-to-r from-amber-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-2xl">
              Welcome Home
            </span>
          </h1>

          {/* Church Name */}
          <p
            className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-200 mb-4 transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Grace Community Church
          </p>

          {/* Subtitle */}
          <p
            className={`mt-6 text-lg sm:text-xl lg:text-2xl text-gray-200 max-w-3xl leading-relaxed transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            A place where faith comes alive, community thrives, and every person
            finds their purpose in Christ
          </p>

          {/* Verse */}
          <div
            className={`mt-8 px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-2xl transition-all duration-1000 delay-600 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-gray-200 italic text-lg">
              &ldquo;For where two or three gather in my name, there am I with
              them.&rdquo;
            </p>
            <p className="text-amber-300 font-semibold mt-2">Matthew 18:20</p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <button className="group relative px-10 py-5 overflow-hidden rounded-2xl font-bold text-white transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-amber-500/50">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 transition-transform duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center space-x-2 text-lg">
                <span>Plan Your Visit</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </span>
            </button>

            <button className="group px-10 py-5 bg-white/10 backdrop-blur-xl text-white rounded-2xl font-bold border-2 border-white/40 hover:bg-white/20 hover:border-white/60 transition-all duration-300 hover:scale-105 text-lg">
              <span className="flex items-center space-x-2">
                <Compass className="w-5 h-5" />
                <span>New Here?</span>
              </span>
            </button>
          </div>

          {/* Service Times */}
          <div
            className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl transition-all duration-1000 delay-900 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {serviceInfo.map((info, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                <info.icon className="w-8 h-8 text-amber-400 mb-3" />
                <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                <p className="text-white font-semibold text-center">
                  {info.value}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div
            className={`mt-16 transition-all duration-1000 delay-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <div className="flex flex-col items-center space-y-2 animate-bounce">
              <span className="text-white/60 text-sm">Discover More</span>
              <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
                <div className="w-1.5 h-3 bg-amber-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ministries Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-indigo-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-amber-500/20 backdrop-blur-sm rounded-full border border-amber-500/30 mb-6">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-amber-300 font-semibold text-lg">
                Get Involved
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Discover Your Place
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Find where you belong and make a lasting impact in our community
            </p>
          </div>

          {/* Ministry Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                style={{
                  animation: "fadeInUp 0.8s ease-out forwards",
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-blue-500/5 to-purple-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
                    {feature.description}
                  </p>

                  <button className="text-amber-400 font-semibold flex items-center space-x-2 group-hover:text-amber-300 transition-colors">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-950 to-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="relative p-16 bg-gradient-to-br from-amber-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-2xl rounded-[3rem] border-2 border-white/20 overflow-hidden shadow-2xl">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-amber-500 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute -bottom-20 -right-20 w-60 h-60 bg-blue-500 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>

            <div className="relative text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl mb-8 shadow-xl">
                <Heart className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                You&apos;re Invited
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Whether you&apos;re exploring faith or seeking deeper
                fellowship, there&apos;s a place for you here. Come as you are.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="group relative px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-amber-500/50 transform hover:-translate-y-1 transition-all duration-300 text-lg">
                  <span className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>View Events Calendar</span>
                  </span>
                </button>

                <button className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold border-2 border-white/40 hover:bg-white/20 hover:border-white/60 transition-all duration-300 text-lg">
                  Contact Us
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
      `}</style>
    </div>
  );
}
