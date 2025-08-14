'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Car, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowLeft,
  CheckCircle,
  Users,
  Building
} from "lucide-react";
import Link from 'next/link';

export default function RegisterPage() {
  const [userType, setUserType] = useState<'driver' | 'owner' | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    licenseNumber: '',
    vehicleModel: '',
    vehicleYear: '',
    plateNumber: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', { userType, ...formData });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      {/* Header */}
      <header className="px-4 py-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <ArrowLeft className="w-6 h-6 text-purple-600 group-hover:text-purple-700 transition-colors" />
            <div className="flex items-center space-x-2 hover:scale-105 transition-all duration-200">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center shadow-lg">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-purple-900">MamaRide</span>
            </div>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-8 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Join <span className="text-purple-600">MamaRide</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start your journey with us today. Choose your role and get started in minutes.
            </p>
          </div>

          {!userType ? (
            /* User Type Selection */
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <Card 
                className="cursor-pointer border-2 border-transparent hover:border-purple-300 hover:shadow-lg transition-all duration-200"
                onClick={() => setUserType('driver')}
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    Register as Driver
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">
                    Drive with MamaRide and earn up to 85% of your ride earnings
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Flexible working hours</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Weekly payments</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>24/7 support</span>
                    </div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">
                    85% Commission
                  </Badge>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer border-2 border-transparent hover:border-purple-300 hover:shadow-lg transition-all duration-200"
                onClick={() => setUserType('owner')}
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                    <Building className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    Register as Car Owner
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600">
                    Add your vehicles to our platform and receive transparent reports
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Weekly performance reports</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Real-time tracking</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Transparent earnings</span>
                    </div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">
                    Full Transparency
                  </Badge>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Registration Form */
            <Card className="max-w-2xl mx-auto shadow-lg">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                  {userType === 'driver' ? (
                    <User className="w-8 h-8 text-white" />
                  ) : (
                    <Building className="w-8 h-8 text-white" />
                  )}
                </div>
                <CardTitle className="text-3xl font-bold text-gray-900">
                  {userType === 'driver' ? 'Driver Registration' : 'Car Owner Registration'}
                </CardTitle>
                <p className="text-gray-600">
                  Fill in your details to get started with MamaRide
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Users className="w-5 h-5 text-purple-600" />
                      <span>Personal Information</span>
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                          Full Name
                        </Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="Enter your full name"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="+254 7XX XXX XXX"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="your@email.com"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="location" className="text-sm font-medium text-gray-700">
                          Location
                        </Label>
                        <Input
                          id="location"
                          name="location"
                          type="text"
                          required
                          value={formData.location}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="Mombasa, Kenya"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Driver-specific fields */}
                  {userType === 'driver' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                        <Car className="w-5 h-5 text-purple-600" />
                        <span>Driver Information</span>
                      </h3>
                      
                      <div className="space-y-2">
                        <Label htmlFor="licenseNumber" className="text-sm font-medium text-gray-700">
                          Driving License Number
                        </Label>
                        <Input
                          id="licenseNumber"
                          name="licenseNumber"
                          type="text"
                          required
                          value={formData.licenseNumber}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="Enter your license number"
                        />
                      </div>
                    </div>
                  )}

                  {/* Vehicle Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Car className="w-5 h-5 text-purple-600" />
                      <span>Vehicle Information</span>
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vehicleModel" className="text-sm font-medium text-gray-700">
                          Vehicle Model
                        </Label>
                        <Input
                          id="vehicleModel"
                          name="vehicleModel"
                          type="text"
                          required
                          value={formData.vehicleModel}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="e.g., Toyota Corolla"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="vehicleYear" className="text-sm font-medium text-gray-700">
                          Vehicle Year
                        </Label>
                        <Input
                          id="vehicleYear"
                          name="vehicleYear"
                          type="number"
                          required
                          value={formData.vehicleYear}
                          onChange={handleInputChange}
                          className="w-full"
                          placeholder="2020"
                          min="2000"
                          max="2024"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="plateNumber" className="text-sm font-medium text-gray-700">
                        License Plate Number
                      </Label>
                      <Input
                        id="plateNumber"
                        name="plateNumber"
                        type="text"
                        required
                        value={formData.plateNumber}
                        onChange={handleInputChange}
                        className="w-full"
                        placeholder="KXX 000X"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 text-lg"
                    >
                      Complete Registration
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setUserType(null)}
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                    >
                      ← Back to selection
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}