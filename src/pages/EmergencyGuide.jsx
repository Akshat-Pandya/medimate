// import React from "react";

// const EmergencyGuide = () => {
//   return (
//     <div className="p-5">
//       <h1 className="text-2xl font-bold">EmergencyGuide</h1>
//     </div>
//   );
// };

// export default EmergencyGuide;

import React, { useState } from 'react';
import { 
  Phone, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  User, 
  Heart,
  Flame,
  Scissors,
  Bone,
  Droplets,
  Shield,
  AlertTriangle,
  Clock,
  Navigation
} from 'lucide-react';

const EmergencyGuide = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  // Sample user emergency info (later fetch from DB)
  const userEmergencyInfo = {
    name: 'Priya Sharma',
    bloodGroup: 'O+',
    knownConditions: ['Hypertension', 'Anxiety'],
    allergies: 'Peanuts, Shellfish, Dust mites',
    emergencyContact: {
      name: 'Rajesh Sharma (Father)',
      number: '+91 9123456789'
    }
  };

  const firstAidInstructions = [
    {
      id: 'cardiac-arrest',
      title: 'Cardiac Arrest (CPR)',
      icon: Heart,
      color: 'bg-red-500',
      steps: [
        'Check for responsiveness - tap shoulders and shout "Are you okay?"',
        'Call 108 immediately or ask someone else to do it',
        'Place heel of one hand on center of chest, between nipples',
        'Place other hand on top, interlocking fingers',
        'Push hard and fast at least 2 inches deep',
        'Allow complete chest recoil between compressions',
        'Push at rate of 100-120 compressions per minute',
        'Continue until emergency services arrive'
      ]
    },
    {
      id: 'burns',
      title: 'Burns',
      icon: Flame,
      color: 'bg-orange-500',
      steps: [
        'Remove from heat source immediately',
        'Cool the burn with running water for 10-20 minutes',
        'Remove jewelry/clothing before swelling occurs',
        'Cover with sterile, non-adhesive bandage',
        'Do NOT use ice, butter, or ointments',
        'For severe burns, seek immediate medical attention',
        'Keep person warm and treat for shock if needed'
      ]
    },
    {
      id: 'choking',
      title: 'Choking',
      icon: Scissors,
      color: 'bg-purple-500',
      steps: [
        'Ask "Are you choking?" - if yes, proceed',
        'Stand behind person, wrap arms around waist',
        'Make fist with one hand, place above navel',
        'Grasp fist with other hand',
        'Give quick upward thrusts into abdomen',
        'Repeat until object dislodges or person becomes unconscious',
        'If unconscious, begin CPR and call 108'
      ]
    },
    {
      id: 'fractures',
      title: 'Fractures',
      icon: Bone,
      color: 'bg-blue-500',
      steps: [
        'Do not move the injured person unless in immediate danger',
        'Control bleeding with direct pressure around wound',
        'Immobilize the injured area using splints',
        'Apply ice pack wrapped in cloth to reduce swelling',
        'Monitor for signs of shock',
        'Seek immediate medical attention',
        'Do NOT try to realign broken bones'
      ]
    },
    {
      id: 'bleeding',
      title: 'Severe Bleeding',
      icon: Droplets,
      color: 'bg-red-600',
      steps: [
        'Apply direct pressure to wound with clean cloth',
        'Maintain pressure continuously',
        'If blood soaks through, add more cloth on top',
        'Elevate injured area above heart level if possible',
        'Apply pressure to pressure points if bleeding continues',
        'Treat for shock - keep person warm and calm',
        'Call 108 for severe bleeding'
      ]
    },
    {
      id: 'snake-bite',
      title: 'Snake Bite',
      icon: Shield,
      color: 'bg-green-600',
      steps: [
        'Keep victim calm and still',
        'Remove jewelry before swelling occurs',
        'Position bite below heart level',
        'Cover bite with clean, dry bandage',
        'Mark edge of swelling with pen and time',
        'Do NOT cut, suck, or apply ice to bite',
        'Get to hospital immediately - call 108',
        'Try to remember snake appearance for medical team'
      ]
    }
  ];

  const nearbyHospitals = [
    { name: 'AIIMS Bhopal', distance: '2.3 km', time: '8 min', phone: '+91 755 267 4001' },
    { name: 'Chirayu Medical College', distance: '3.1 km', time: '12 min', phone: '+91 755 266 8000' },
    { name: 'Gandhi Medical College', distance: '4.5 km', time: '15 min', phone: '+91 755 274 0444' },
    { name: 'Bansal Hospital', distance: '5.2 km', time: '18 min', phone: '+91 755 671 1000' }
  ];

  const handleEmergencyCall = () => {
    window.open('tel:108', '_self');
  };

  const handleEmergencyMessage = () => {
    const message = `EMERGENCY: ${userEmergencyInfo.name} needs help. Blood Group: ${userEmergencyInfo.bloodGroup}. Known conditions: ${userEmergencyInfo.knownConditions.join(', ')}. Please call immediately.`;
    window.open(`sms:${userEmergencyInfo.emergencyContact.number}?body=${encodeURIComponent(message)}`, '_self');
  };

  const toggleCard = (cardId) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Emergency Guide</h1>
              <p className="text-sm text-gray-600">Quick access to emergency help and first aid</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Quick Emergency Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Quick Emergency Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleEmergencyCall}
              className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-4"
            >
              <Phone className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xl font-bold">Call Ambulance</div>
                <div className="text-red-100">Tap to call 108</div>
              </div>
            </button>
            
            <button
              onClick={handleEmergencyMessage}
              className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-4"
            >
              <MessageSquare className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xl font-bold">Alert Emergency Contact</div>
                <div className="text-orange-100">Send location & medical info</div>
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* First Aid Instructions */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-teal-500" />
              First Aid Instructions
            </h2>
            <div className="space-y-4">
              {firstAidInstructions.map((instruction) => {
                const Icon = instruction.icon;
                const isExpanded = expandedCard === instruction.id;
                
                return (
                  <div key={instruction.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleCard(instruction.id)}
                      className="w-full p-6 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${instruction.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{instruction.title}</h3>
                          <p className="text-sm text-gray-600">Click to view step-by-step instructions</p>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                    
                    {isExpanded && (
                      <div className="px-6 pb-6 border-t border-gray-100">
                        <div className="bg-gray-50 rounded-lg p-4 mt-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Clock className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-medium text-gray-700">Step-by-step instructions:</span>
                          </div>
                          <ol className="space-y-2">
                            {instruction.steps.map((step, index) => (
                              <li key={index} className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-teal-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                                  {index + 1}
                                </span>
                                <span className="text-sm text-gray-700 leading-relaxed">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nearest Hospitals */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-500" />
                Nearest Hospitals
              </h3>
              <div className="space-y-3">
                {nearbyHospitals.map((hospital, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900 text-sm">{hospital.name}</h4>
                      <button
                        onClick={() => window.open(`tel:${hospital.phone}`, '_self')}
                        className="text-teal-500 hover:text-teal-600"
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <Navigation className="w-3 h-3" />
                        {hospital.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {hospital.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors text-sm font-medium">
                View on Map
              </button>
            </div>

            {/* Your Emergency Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-teal-500" />
                Your Emergency Info
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm font-medium text-gray-600">Name</span>
                  <span className="text-sm text-gray-900 font-semibold">{userEmergencyInfo.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm font-medium text-gray-600">Blood Group</span>
                  <span className="text-sm bg-red-100 text-red-800 px-2 py-1 rounded font-bold">
                    {userEmergencyInfo.bloodGroup}
                  </span>
                </div>
                <div className="py-2 border-b border-gray-100">
                  <span className="text-sm font-medium text-gray-600 block mb-1">Known Conditions</span>
                  <div className="flex flex-wrap gap-1">
                    {userEmergencyInfo.knownConditions.map((condition, index) => (
                      <span key={index} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="py-2 border-b border-gray-100">
                  <span className="text-sm font-medium text-gray-600 block mb-1">Allergies</span>
                  <span className="text-sm text-red-700 bg-red-50 px-2 py-1 rounded">
                    {userEmergencyInfo.allergies}
                  </span>
                </div>
                <div className="py-2">
                  <span className="text-sm font-medium text-gray-600 block mb-1">Emergency Contact</span>
                  <div className="text-sm text-gray-900">
                    <div className="font-semibold">{userEmergencyInfo.emergencyContact.name}</div>
                    <button
                      onClick={() => window.open(`tel:${userEmergencyInfo.emergencyContact.number}`, '_self')}
                      className="text-teal-600 hover:text-teal-800 flex items-center gap-1 mt-1"
                    >
                      <Phone className="w-3 h-3" />
                      {userEmergencyInfo.emergencyContact.number}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Tips */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Remember
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></span>
                  Stay calm and assess the situation
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></span>
                  Call for professional help first
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></span>
                  Don't move severely injured victims
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0"></span>
                  Your safety comes first
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyGuide;


// APIs Needed
// ➤ GET /api/profile
// To fetch user emergency info (name, blood group, etc.)

// ➤ Optional: GET /api/nearby-hospitals
// To fetch nearby hospitals (or use Google Places API)