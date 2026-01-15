// PreferenceSettings.jsx
import React, { useState } from 'react';
import { 
  Globe, 
  Palette, 
  Calendar, 
  Clock, 
  Moon, 
  Sun,
  Bell,
  Save
} from 'lucide-react';

const PreferenceSettings = () => {
  const [preferences, setPreferences] = useState({
    language: 'fr',
    theme: 'light',
    dateFormat: 'DD/MM/YYYY',
    timezone: 'Europe/Paris',
    notifications: {
      email: true,
      push: true,
      marketing: false,
    }
  });

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const themes = [
    { id: 'light', name: 'Clair', icon: <Sun className="w-5 h-5" /> },
    { id: 'dark', name: 'Sombre', icon: <Moon className="w-5 h-5" /> },
    { id: 'auto', name: 'Auto', icon: <Palette className="w-5 h-5" /> },
  ];

  const dateFormats = [
    { id: 'DD/MM/YYYY', label: '31/12/2023' },
    { id: 'MM/DD/YYYY', label: '12/31/2023' },
    { id: 'YYYY-MM-DD', label: '2023-12-31' },
    { id: 'DD MMM YYYY', label: '31 Déc 2023' },
  ];

  const timezones = [
    { id: 'Europe/Paris', label: 'Paris (GMT+1)' },
    { id: 'Europe/London', label: 'Londres (GMT+0)' },
    { id: 'America/New_York', label: 'New York (GMT-5)' },
    { id: 'Asia/Tokyo', label: 'Tokyo (GMT+9)' },
  ];

  const updatePreference = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const toggleNotification = (type) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: !prev.notifications[type]
      }
    }));
  };

  const handleSave = async () => {
    // Simuler une sauvegarde
    await new Promise(resolve => setTimeout(resolve, 800));
    alert('Préférences enregistrées !');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-primary-dark mb-6">
          Préférences d'affichage
        </h2>

        {/* Langue */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-accent-purple" />
            <h3 className="text-lg font-semibold text-gray-800">Langue</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => updatePreference('language', lang.code)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  preferences.language === lang.code
                    ? 'border-accent-purple bg-accent-purple/10'
                    : 'border-gray-200 hover:border-accent-purple/50'
                }`}
              >
                <div className="text-2xl mb-2">{lang.flag}</div>
                <div className="font-medium">{lang.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Thème */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-accent-purple" />
            <h3 className="text-lg font-semibold text-gray-800">Thème d'affichage</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => updatePreference('theme', theme.id)}
                className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                  preferences.theme === theme.id
                    ? 'border-accent-purple bg-gradient-to-r from-accent-purple/10 to-primary-dark/10'
                    : 'border-gray-200 hover:border-accent-purple/30'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  preferences.theme === theme.id
                    ? 'bg-accent-purple text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {theme.icon}
                </div>
                <div className="text-left">
                  <div className="font-medium">{theme.name}</div>
                  {theme.id === 'auto' && (
                    <div className="text-sm text-gray-500">Suit les préférences système</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Format de date */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-accent-purple" />
            <h3 className="text-lg font-semibold text-gray-800">Format de date</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dateFormats.map((format) => (
              <button
                key={format.id}
                onClick={() => updatePreference('dateFormat', format.id)}
                className={`px-4 py-3 rounded-xl border transition-all ${
                  preferences.dateFormat === format.id
                    ? 'border-primary-dark bg-primary-dark/5 text-primary-dark'
                    : 'border-gray-200 hover:border-primary-dark/50'
                }`}
              >
                {format.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fuseau horaire */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-accent-purple" />
            <h3 className="text-lg font-semibold text-gray-800">Fuseau horaire</h3>
          </div>
          
          <select
            value={preferences.timezone}
            onChange={(e) => updatePreference('timezone', e.target.value)}
            className="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent"
          >
            {timezones.map((tz) => (
              <option key={tz.id} value={tz.id}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-accent-purple" />
            <h3 className="text-lg font-semibold text-gray-800">Notifications</h3>
          </div>
          
          <div className="space-y-3">
            {Object.entries(preferences.notifications).map(([type, enabled]) => (
              <div
                key={type}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-accent-purple/30 transition-colors"
              >
                <div>
                  <div className="font-medium capitalize">{type}</div>
                  <div className="text-sm text-gray-500">
                    {type === 'email' && 'Recevoir des notifications par email'}
                    {type === 'push' && 'Notifications push dans le navigateur'}
                    {type === 'marketing' && 'Offres promotionnelles et newsletters'}
                  </div>
                </div>
                
                <button
                  onClick={() => toggleNotification(type)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    enabled ? 'bg-primary-dark' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bouton de sauvegarde */}
        <div className="pt-6 border-t border-gray-200">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gradient-accent text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            Enregistrer toutes les préférences
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreferenceSettings;