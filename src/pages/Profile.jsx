import { useState } from 'react'
import { User, Settings, Shield, CreditCard, Bell, LogOut, Edit } from 'lucide-react'

const Profile = () => {
  const [user] = useState({
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@email.com',
    phone: '+977-9841234567',
    address: 'Kathmandu, Nepal',
    kycStatus: 'verified',
    memberSince: '2024-01-15'
  })

  const [notifications, setNotifications] = useState({
    transactions: true,
    loans: true,
    promotions: false,
    security: true
  })

  const menuItems = [
    { icon: User, label: 'Personal Information', action: 'edit' },
    { icon: CreditCard, label: 'Payment Methods', action: 'manage' },
    { icon: Shield, label: 'Security Settings', action: 'security' },
    { icon: Bell, label: 'Notifications', action: 'notifications' },
    { icon: Settings, label: 'App Settings', action: 'settings' },
    { icon: LogOut, label: 'Logout', action: 'logout', danger: true }
  ]

  const stats = [
    { label: 'Total Transactions', value: '156', color: 'text-blue-600' },
    { label: 'Loans Taken', value: '3', color: 'text-green-600' },
    { label: 'Credit Score', value: '750', color: 'text-purple-600' },
    { label: 'Savings', value: 'NPR 25K', color: 'text-orange-600' }
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-600">{user.phone}</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  user.kycStatus === 'verified' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  <Shield size={12} className="mr-1" />
                  {user.kycStatus === 'verified' ? 'KYC Verified' : 'KYC Pending'}
                </div>
              </div>
            </div>
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Edit size={16} />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card text-center">
            <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Menu Items */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors ${
                item.danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="text-gray-400">›</div>
            </button>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900 capitalize">{key}</div>
                <div className="text-sm text-gray-500">
                  {key === 'transactions' && 'Get notified about your transactions'}
                  {key === 'loans' && 'Updates about your loan applications'}
                  {key === 'promotions' && 'Special offers and promotions'}
                  {key === 'security' && 'Security alerts and login notifications'}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setNotifications(prev => ({
                    ...prev,
                    [key]: e.target.checked
                  }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Account Information */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Member Since</div>
            <div className="font-medium text-gray-900">{new Date(user.memberSince).toLocaleDateString()}</div>
          </div>
          <div>
            <div className="text-gray-500">Account Type</div>
            <div className="font-medium text-gray-900">Premium</div>
          </div>
          <div>
            <div className="text-gray-500">Address</div>
            <div className="font-medium text-gray-900">{user.address}</div>
          </div>
          <div>
            <div className="text-gray-500">Language</div>
            <div className="font-medium text-gray-900">English / नेपाली</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile