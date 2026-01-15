// SecuritySettings.jsx
import React, { useState } from 'react';
import { 
  Lock, 
  Key, 
  Shield, 
  Eye, 
  EyeOff, 
  CheckCircle,
  Clock,
  Smartphone,
  Mail
} from 'lucide-react';

const SecuritySettings = () => {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const [loginHistory, setLoginHistory] = useState([
    { id: 1, device: 'iPhone 13', browser: 'Safari', location: 'Paris, FR', date: '2024-01-15 14:30', status: 'active' },
    { id: 2, device: 'MacBook Pro', browser: 'Chrome', location: 'Lyon, FR', date: '2024-01-14 09:15', status: 'active' },
    { id: 3, device: 'Android Phone', browser: 'Firefox', location: 'New York, US', date: '2024-01-10 22:45', status: 'expired' },
  ]);

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setIsChangingPassword(true);
    
    // Simuler une requête API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Mot de passe changé avec succès !');
    setIsChangingPassword(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const revokeSession = (id) => {
    setLoginHistory(prev => prev.filter(session => session.id !== id));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
          <Shield className="w-6 h-6" />
          Sécurité du compte
        </h2>

        {/* Changer le mot de passe */}
        <div className="mb-8 p-6 bg-gradient-light rounded-2xl border border-accent-gray/20">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Key className="w-5 h-5" />
            Changer le mot de passe
          </h3>
          
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {['currentPassword', 'newPassword', 'confirmPassword'].map((field, index) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {index === 0 ? 'Mot de passe actuel' : 
                   index === 1 ? 'Nouveau mot de passe' : 'Confirmer le mot de passe'}
                </label>
                <div className="relative">
                  <input
                    type={showPasswords[field.split('Password')[0].toLowerCase()] ? 'text' : 'password'}
                    value={passwordForm[field]}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, [field]: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-purple focus:border-transparent pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility(field.split('Password')[0].toLowerCase())}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-accent-purple"
                  >
                    {showPasswords[field.split('Password')[0].toLowerCase()] ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
            
            <button
              type="submit"
              disabled={isChangingPassword}
              className="mt-4 px-6 py-3 bg-accent-purple text-white font-semibold rounded-xl hover:bg-accent-purple/90 transition-colors disabled:opacity-50"
            >
              {isChangingPassword ? 'Changement en cours...' : 'Mettre à jour le mot de passe'}
            </button>
          </form>
        </div>

        {/* Authentification à deux facteurs */}
        <div className="mb-8 p-6 bg-gradient-dark rounded-2xl border border-primary-dark/20">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Authentification à deux facteurs
          </h3>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-gray-700 mb-2">
                Renforcez la sécurité de votre compte avec la 2FA
              </p>
              <p className="text-sm text-gray-500">
                Recevez un code sur votre téléphone ou par email à chaque connexion
              </p>
            </div>
            
            <div className="flex gap-3">
              <button className="px-4 py-2 border border-primary-dark text-primary-dark rounded-lg hover:bg-primary-dark/10 transition-colors flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                Téléphone
              </button>
              <button className="px-4 py-2 border border-accent-purple text-accent-purple rounded-lg hover:bg-accent-purple/10 transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </button>
            </div>
          </div>
        </div>

        {/* Historique des connexions */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Historique des connexions
          </h3>
          
          <div className="space-y-4">
            {loginHistory.map((session) => (
              <div
                key={session.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-accent-purple/30 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      session.status === 'active' 
                        ? 'bg-primary-dark/10 text-primary-dark' 
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {session.status === 'active' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Clock className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{session.device}</div>
                      <div className="text-sm text-gray-500">
                        {session.browser} • {session.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="text-sm text-gray-500">{session.date}</div>
                    {session.status === 'active' && (
                      <button
                        onClick={() => revokeSession(session.id)}
                        className="px-3 py-1 text-sm border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Déconnecter
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;