// ProfileSettings.jsx
import React, { useState, useRef } from 'react';
import { Camera, Save, Mail, Phone, User } from 'lucide-react';

const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    firstName: 'gmaty',
    lastName: 'ayoub',
    email: 'ayoub@example.com',
    phone: '+216 28507819',
    position: 'developeur full stack',
    department: 'informatique',
  });

  const [avatar, setAvatar] = useState('https://api.dicebear.com/7.x/avataaars/svg?seed=Jean');
  const fileInputRef = useRef(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simuler une requête API
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert('Profil mis à jour avec succès !');
  };

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
          <User className="w-6 h-6" />
          Informations du profil
        </h2>
        
        {/* Avatar Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
            <div className="relative group">
              <img
                src={avatar}
                alt="Profile"
                className="w-32 h-32 rounded-2xl object-cover border-4 border-accent-purple/20 shadow-lg"
              />
              <button
                onClick={handleAvatarClick}
                className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-8 h-8 text-white" />
              </button>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {profile.firstName} {profile.lastName}
              </h3>
              <p className="text-accent-gray">{profile.position}</p>
              <p className="text-sm text-gray-500">{profile.department}</p>
            </div>
          </div>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          
          <button
            onClick={handleAvatarClick}
            className="px-4 py-2 bg-accent-purple/10 text-accent-purple rounded-lg hover:bg-accent-purple/20 transition-colors"
          >
            Changer la photo
          </button>
        </div>

        {/* Form Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prénom
            </label>
            <input
              type="text"
              value={profile.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom
            </label>
            <input
              type="text"
              value={profile.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Téléphone
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-3 bg-primary-dark text-white font-semibold rounded-xl hover:bg-primary-darker transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;