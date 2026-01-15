// SettingsPanel.jsx
import React, { useState } from 'react';
import ProfileSettings from './ProfileSettings';
import SecuritySettings from './SecuritySettings';
import PreferencesSettings from './PreferenceSettings';
import { UserCircle, Lock, Cog, ChevronRight } from 'lucide-react';

/**
 * Panneau de paramètres principal avec navigation par onglets
 * @returns {JSX.Element} Composant SettingsPanel
 */
const SettingsPanel = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    {
      id: 'profile',
      label: 'Profil',
      icon: <UserCircle className="w-5 h-5" />,
      description: 'Informations personnelles'
    },
    {
      id: 'security',
      label: 'Sécurité',
      icon: <Lock className="w-5 h-5" />,
      description: 'Mot de passe et connexion'
    },
    {
      id: 'preferences',
      label: 'Préférences',
      icon: <Cog className="w-5 h-5" />,
      description: 'Langue et thème'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-primary p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Paramètres
          </h1>
          <p className="text-accent-gray/80">
            Gérez vos informations personnelles et préférences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Navigation latérale */}
          <div className="lg:w-1/4">
            <div className="bg-primary-darker/70 backdrop-blur-sm rounded-2xl p-1 border border-primary-light/20">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl mb-1 transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-accent-purple text-white shadow-lg' 
                      : 'text-accent-gray hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      activeTab === tab.id ? 'bg-white/20' : 'bg-primary-dark/30'
                    }`}>
                      {tab.icon}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">{tab.label}</div>
                      <div className={`text-sm ${
                        activeTab === tab.id ? 'text-white/80' : 'text-accent-gray/70'
                      }`}>
                        {tab.description}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform ${
                    activeTab === tab.id ? 'rotate-90' : ''
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Contenu principal */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="p-6 md:p-8">
                {activeTab === 'profile' && <ProfileSettings />}
                {activeTab === 'security' && <SecuritySettings />}
                {activeTab === 'preferences' && <PreferencesSettings />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;