"use client"

import { Phone, MapPin, Star, Clock, Wrench, Zap, Snowflake, Waves, Recycle, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handlePhoneCall = () => {
    window.location.href = "tel:+919335599773"
  }

  const handleLocationClick = () => {
    const address = "D45/107 Luxmanpura, Ramapura Luxa, Varanasi, Uttar Pradesh 221010"
    const encodedAddress = encodeURIComponent(address)
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, "_blank")
  }

  const services = [
    {
      icon: <Snowflake className="h-8 w-8" />,
      title: "AC Repair & Service",
      description: "Complete air conditioning repair, maintenance, and installation services",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Refrigerator Repair",
      description: "Expert refrigerator and freezer repair services for all brands",
    },
    {
      icon: <Waves className="h-8 w-8" />,
      title: "Washing Machine Repair",
      description: "Professional washing machine repair and maintenance services",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Electronics Repair",
      description: "General electronics repair and troubleshooting services",
    },
    {
      icon: <Recycle className="h-8 w-8" />,
      title: "Electronics Recycling",
      description: "Eco-friendly electronics recycling and disposal services",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 scroll-smooth">
      {/* Header */}
      <header
        className={`bg-white shadow-sm border-b transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg transform transition-transform duration-300 hover:scale-110 hover:rotate-12">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Anamika Electronics</h1>
                <p className="text-sm text-gray-600">Professional Electronics Repair</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={handlePhoneCall}
                className="bg-green-600 hover:bg-green-700 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 text-yellow-400 fill-current transition-all duration-500 delay-${(i + 1) * 100} ${isVisible ? "scale-100 rotate-0" : "scale-0 rotate-180"}`}
                    />
                  ))}
                  <Star
                    className={`h-5 w-5 text-gray-300 transition-all duration-500 delay-500 ${isVisible ? "scale-100 rotate-0" : "scale-0 rotate-180"}`}
                  />
                </div>
                <span className="text-sm text-gray-600">4.2 (17 Google Reviews)</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Expert Electronics Repair Services in
                <span className="text-blue-600 inline-block transform transition-all duration-500 hover:scale-105">
                  {" "}
                  Varanasi
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8">
                AC Repair, Refrigerator Service, Washing Machine Repair & More. Trusted by customers across Varanasi
                with professional repair services.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={handlePhoneCall}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  093355 99773
                </Button>
                <Button
                  onClick={handleLocationClick}
                  variant="outline"
                  size="lg"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <MapPin className="h-5 w-5 mr-2" />
                  Get Directions
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center transform transition-all duration-300 hover:scale-105">
                  <Clock className="h-4 w-4 mr-1" />
                  Opens 10 AM Wed
                </div>
                <div className="flex items-center transform transition-all duration-300 hover:scale-105">
                  <Award className="h-4 w-4 mr-1" />
                  Licensed & Insured
                </div>
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-500 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-3xl">
                <div className="text-center mb-6">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Wus2ymypLj2Z2PWVscIykIGCqHK0JQ.png"
                    alt="Satish Verma - Owner of Anamika Electronics"
                    className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-blue-100 transform transition-all duration-500 hover:scale-110 hover:border-blue-300"
                  />
                  <h3 className="text-2xl font-bold text-gray-900 mt-4">Satish Verma</h3>
                  <p className="text-blue-600 font-medium">Owner & Lead Technician</p>
                  <p className="text-gray-600 mt-2">15+ Years Experience in Electronics Repair</p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 transform transition-all duration-300 hover:bg-blue-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Why Choose Us?</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="transform transition-all duration-300 hover:translate-x-2">
                      • Expert repair services for all major brands
                    </li>
                    <li className="transform transition-all duration-300 hover:translate-x-2">
                      • Quick turnaround time
                    </li>
                    <li className="transform transition-all duration-300 hover:translate-x-2">
                      • Genuine spare parts only
                    </li>
                    <li className="transform transition-all duration-300 hover:translate-x-2">
                      • Warranty on all repairs
                    </li>
                    <li className="transform transition-all duration-300 hover:translate-x-2">
                      • Eco-friendly recycling services
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-12 transition-all duration-1000 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Professional repair services for all your electronic appliances</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`hover:shadow-lg transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${800 + index * 100}ms`,
                }}
              >
                <CardContent className="p-6">
                  <div className="text-blue-600 mb-4 transform transition-all duration-300 hover:scale-125 hover:rotate-12">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div
              className={`transition-all duration-1000 delay-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>

              <div className="space-y-6">
                <div
                  onClick={handleLocationClick}
                  className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className="bg-blue-100 p-3 rounded-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Address</h3>
                    <p className="text-gray-600">D45/107 Luxmanpura, Ramapura Luxa</p>
                    <p className="text-gray-600">Varanasi, Uttar Pradesh 221010</p>
                    <p className="text-blue-600 text-sm mt-1">Click to open in Google Maps</p>
                  </div>
                </div>

                <div
                  onClick={handlePhoneCall}
                  className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className="bg-green-100 p-3 rounded-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">093355 99773</p>
                    <p className="text-green-600 text-sm mt-1">Click to call now</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                  <div className="bg-yellow-100 p-3 rounded-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Business Hours</h3>
                    <p className="text-gray-600">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                    <p className="text-red-600 text-sm mt-1">Currently Closed - Opens 10 AM Wed</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`transition-all duration-1000 delay-1200 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Service Areas</h2>
              <div className="bg-white rounded-lg shadow-sm p-6 transform transition-all duration-300 hover:shadow-lg">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 transform transition-all duration-300 hover:bg-green-100 hover:scale-105">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="bg-green-100 p-2 rounded-full transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                      <Wrench className="h-5 w-5 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-green-800">Home Service Available</h4>
                  </div>
                  <p className="text-green-700 text-sm">
                    We provide convenient home service for all repairs. No need to bring heavy appliances to our shop -
                    we come to you!
                  </p>
                </div>

                <p className="text-gray-600 mb-4">
                  We provide electronics repair services across Varanasi and surrounding areas:
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Main Areas:</h4>
                    <ul className="space-y-1">
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Ramapura Luxa
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Godowlia
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Cantonment
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Sigra
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Lanka
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Extended Areas:</h4>
                    <ul className="space-y-1">
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Mahmoorganj
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Bhelupur
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Nadesar
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Sarnath
                      </li>
                      <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-blue-600">
                        • Ramnagar
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`bg-gray-900 text-white py-12 transition-all duration-1000 delay-1400 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Anamika Electronics</h3>
                  <p className="text-gray-400">Professional Electronics Repair</p>
                </div>
              </div>
              <p className="text-gray-400">
                Your trusted partner for all electronics repair needs in Varanasi. Quality service, genuine parts, and
                customer satisfaction guaranteed.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-white">
                  AC Repair & Service
                </li>
                <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-white">
                  Refrigerator Repair
                </li>
                <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-white">
                  Washing Machine Repair
                </li>
                <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-white">
                  Electronics Repair
                </li>
                <li className="transform transition-all duration-300 hover:translate-x-2 hover:text-white">
                  Electronics Recycling
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>D45/107 Luxmanpura, Ramapura Luxa</p>
                <p>Varanasi, UP 221010</p>
                <p
                  onClick={handlePhoneCall}
                  className="cursor-pointer hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  📞 093355 99773
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(4)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current transform transition-all duration-300 hover:scale-125"
                      />
                    ))}
                    <Star className="h-4 w-4 text-gray-600 transform transition-all duration-300 hover:scale-125" />
                  </div>
                  <span className="text-sm">4.2/5 (17 Reviews)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Anamika Electronics. All rights reserved. | Owner: Satish Verma</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
