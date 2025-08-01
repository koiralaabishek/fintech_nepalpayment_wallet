import { useState, useEffect } from 'react'
import { Plus, Send, Download, Eye, EyeOff, RefreshCw } from 'lucide-react'
import WalletService from '../services/walletService'
import RealtimeService from '../services/realtimeService'
import NotificationService from '../services/notificationService'

const Wallets = () => {
  const [showBalance, setShowBalance] = useState(true)
  const [selectedWallet, setSelectedWallet] = useState('esewa')
  const [wallets, setWallets] = useState([
    {
      id: 'esewa',
      name: 'eSewa',
      balance: 15000,
      logo: '🟢',
      connected: true
    },
    {
      id: 'khalti',
      name: 'Khalti',
      balance: 8500,
      logo: '🟣',
      connected: true
    },
    {
      id: 'imepay',
      name: 'IME Pay',
      balance: 1500,
      logo: '🔵',
      connected: false
    },
    {
      id: 'prabhupay',
      name: 'PrabhuPay',
      balance: 0,
      logo: '🟡',
      connected: false
    }
  ])
  const [loading, setLoading] = useState(false)
  const [sendMoneyModal, setSendMoneyModal] = useState(false)
  const [receiveMoneyModal, setReceiveMoneyModal] = useState(false)
  const [crossPlatformModal, setCrossPlatformModal] = useState(false)
  const [supportedServices, setSupportedServices] = useState([])
  const [paymentRequest, setPaymentRequest] = useState(null)

  // Initialize real-time connection and load supported services
  useEffect(() => {
    RealtimeService.connect()
    loadSupportedServices()
    
    // Listen for balance updates
    RealtimeService.on('balanceUpdate', (data) => {
      setWallets(prev => prev.map(wallet => 
        wallet.id === data.wallet_type 
          ? { ...wallet, balance: data.new_balance }
          : wallet
      ))
      
      // Show notification
      NotificationService.showTransactionNotification({
        type: 'balance_update',
        amount: data.new_balance,
        recipient: data.wallet_type
      })
    })

    // Listen for transaction updates
    RealtimeService.on('transactionUpdate', (data) => {
      NotificationService.showTransactionNotification(data)
    })

    return () => {
      RealtimeService.disconnect()
    }
  }, [])

  // Load supported external services
  const loadSupportedServices = async () => {
    try {
      const services = await WalletService.getSupportedServices()
      setSupportedServices(services)
    } catch (error) {
      console.error('Failed to load supported services:', error)
    }
  }

  // Refresh wallet balances
  const refreshBalances = async () => {
    setLoading(true)
    try {
      const connectedWallets = await WalletService.getConnectedWallets()
      setWallets(prev => prev.map(wallet => {
        const updated = connectedWallets.find(w => w.id === wallet.id)
        return updated ? { ...wallet, ...updated } : wallet
      }))
    } catch (error) {
      console.error('Failed to refresh balances:', error)
    } finally {
      setLoading(false)
    }
  }

  // Connect wallet
  const connectWallet = async (walletType) => {
    try {
      const result = await WalletService.connectWallet(walletType, {})
      if (result.success) {
        setWallets(prev => prev.map(wallet => 
          wallet.id === walletType 
            ? { ...wallet, connected: true, balance: result.balance }
            : wallet
        ))
        NotificationService.showNotification('Wallet Connected', {
          body: `${walletType} wallet connected successfully`
        })
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  const totalBalance = wallets.reduce((sum, wallet) => sum + (wallet.connected ? wallet.balance : 0), 0)

  return (
    <div className="space-y-6">
      {/* Total Balance Card */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold mb-2">Total Balance</h2>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold">
                {showBalance ? `NPR ${totalBalance.toLocaleString()}` : 'NPR ****'}
              </span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="text-primary-200 hover:text-white"
              >
                {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={refreshBalances}
              disabled={loading}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors">
              <Plus size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button 
            onClick={() => setSendMoneyModal(true)}
            className="flex-1 bg-white text-primary-600 py-2 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
          >
            <Send size={16} />
            <span>Send</span>
          </button>
          <button 
            onClick={() => setReceiveMoneyModal(true)}
            className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
          >
            <Download size={16} />
            <span>Receive</span>
          </button>
        </div>
      </div>

      {/* Wallet List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Connected Wallets</h3>
        
        {wallets.map((wallet) => (
          <div
            key={wallet.id}
            className={`card cursor-pointer transition-all ${
              selectedWallet === wallet.id ? 'ring-2 ring-primary-500' : ''
            } ${!wallet.connected ? 'opacity-60' : ''}`}
            onClick={() => wallet.connected && setSelectedWallet(wallet.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">{wallet.logo}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{wallet.name}</h4>
                  <p className="text-sm text-gray-500">
                    {wallet.connected ? 'Connected' : 'Not Connected'}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                {wallet.connected ? (
                  <div className="text-lg font-semibold text-gray-900">
                    NPR {wallet.balance.toLocaleString()}
                  </div>
                ) : (
                  <button className="btn-primary text-sm">
                    Connect
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cross-Platform Payments */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Cross-Platform Payments</h3>
          <button 
            onClick={() => setCrossPlatformModal(true)}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            View All Services
          </button>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Send and receive money from other payment platforms seamlessly
        </p>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {supportedServices.slice(0, 4).map((service) => (
            <div key={service.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-center cursor-pointer">
              <div className="text-2xl mb-2">{service.logo}</div>
              <div className="text-sm font-medium text-gray-900">{service.name}</div>
              <div className="text-xs text-gray-500 mt-1">
                {service.supported_operations.includes('send') && service.supported_operations.includes('receive') 
                  ? 'Send & Receive' 
                  : service.supported_operations.join(' & ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
            <div className="text-2xl mb-2">📱</div>
            <div className="text-sm font-medium">Mobile Recharge</div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
            <div className="text-2xl mb-2">💡</div>
            <div className="text-sm font-medium">Electricity Bill</div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
            <div className="text-2xl mb-2">🌐</div>
            <div className="text-sm font-medium">Internet Bill</div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
            <div className="text-2xl mb-2">💧</div>
            <div className="text-sm font-medium">Water Bill</div>
          </button>
        </div>
      </div>

      {/* Send Money Modal */}
      {sendMoneyModal && (
        <SendMoneyModal 
          wallets={wallets}
          supportedServices={supportedServices}
          onClose={() => setSendMoneyModal(false)}
        />
      )}

      {/* Receive Money Modal */}
      {receiveMoneyModal && (
        <ReceiveMoneyModal 
          onClose={() => setReceiveMoneyModal(false)}
          onGenerateRequest={setPaymentRequest}
        />
      )}

      {/* Cross-Platform Services Modal */}
      {crossPlatformModal && (
        <CrossPlatformModal 
          services={supportedServices}
          onClose={() => setCrossPlatformModal(false)}
        />
      )}
    </div>
  )
}

// Send Money Modal Component
const SendMoneyModal = ({ wallets, supportedServices, onClose }) => {
  const [sendData, setSendData] = useState({
    fromWallet: '',
    toService: '',
    amount: '',
    recipientId: '',
    recipientName: '',
    note: ''
  })
  const [step, setStep] = useState(1) // 1: Select source, 2: Select destination, 3: Enter details, 4: Confirm
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    setLoading(true)
    try {
      let result
      if (wallets.find(w => w.id === sendData.toService)) {
        // Internal wallet transfer
        result = await WalletService.sendMoney(
          sendData.fromWallet,
          sendData.toService,
          parseFloat(sendData.amount),
          sendData.recipientId
        )
      } else {
        // External service transfer
        result = await WalletService.sendToExternalService(
          sendData.fromWallet,
          sendData.toService,
          parseFloat(sendData.amount),
          {
            recipient_id: sendData.recipientId,
            recipient_name: sendData.recipientName,
            note: sendData.note
          }
        )
      }
      
      if (result.success) {
        NotificationService.showNotification('Money Sent', {
          body: `NPR ${sendData.amount} sent successfully`
        })
        onClose()
      }
    } catch (error) {
      NotificationService.showNotification('Transfer Failed', {
        body: 'There was an error processing your transfer'
      })
    } finally {
      setLoading(false)
    }
  }

  const connectedWallets = wallets.filter(w => w.connected)
  const allDestinations = [...connectedWallets, ...supportedServices]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Send Money</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <Plus className="rotate-45" size={24} />
          </button>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Select Source Wallet</h4>
            {connectedWallets.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => {
                  setSendData(prev => ({ ...prev, fromWallet: wallet.id }))
                  setStep(2)
                }}
                className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{wallet.logo}</span>
                    <div>
                      <div className="font-medium">{wallet.name}</div>
                      <div className="text-sm text-gray-500">NPR {wallet.balance.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <button onClick={() => setStep(1)} className="text-blue-600 hover:text-blue-700">
                ← Back
              </button>
              <h4 className="font-medium text-gray-900">Select Destination</h4>
            </div>
            
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-700">NepalPay Wallets</h5>
              {connectedWallets.filter(w => w.id !== sendData.fromWallet).map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => {
                    setSendData(prev => ({ ...prev, toService: wallet.id }))
                    setStep(3)
                  }}
                  className="w-full p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{wallet.logo}</span>
                    <span className="font-medium">{wallet.name}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-700">External Services</h5>
              {supportedServices.filter(s => s.supported_operations.includes('send')).map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    setSendData(prev => ({ ...prev, toService: service.id }))
                    setStep(3)
                  }}
                  className="w-full p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{service.logo}</span>
                      <span className="font-medium">{service.name}</span>
                    </div>
                    {service.fees.send > 0 && (
                      <span className="text-xs text-gray-500">Fee: NPR {service.fees.send}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <button onClick={() => setStep(2)} className="text-blue-600 hover:text-blue-700">
                ← Back
              </button>
              <h4 className="font-medium text-gray-900">Enter Details</h4>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (NPR)</label>
              <input
                type="number"
                value={sendData.amount}
                onChange={(e) => setSendData(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recipient ID/Phone
              </label>
              <input
                type="text"
                value={sendData.recipientId}
                onChange={(e) => setSendData(prev => ({ ...prev, recipientId: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter recipient ID or phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recipient Name (Optional)
              </label>
              <input
                type="text"
                value={sendData.recipientName}
                onChange={(e) => setSendData(prev => ({ ...prev, recipientName: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter recipient name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note (Optional)</label>
              <textarea
                value={sendData.note}
                onChange={(e) => setSendData(prev => ({ ...prev, note: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="2"
                placeholder="Add a note"
              />
            </div>

            <button
              onClick={() => setStep(4)}
              disabled={!sendData.amount || !sendData.recipientId}
              className="w-full btn-primary disabled:opacity-50"
            >
              Review Transfer
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <button onClick={() => setStep(3)} className="text-blue-600 hover:text-blue-700">
                ← Back
              </button>
              <h4 className="font-medium text-gray-900">Confirm Transfer</h4>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">From:</span>
                <span className="font-medium">
                  {wallets.find(w => w.id === sendData.fromWallet)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">To:</span>
                <span className="font-medium">
                  {allDestinations.find(d => d.id === sendData.toService)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">NPR {parseFloat(sendData.amount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Recipient:</span>
                <span className="font-medium">{sendData.recipientId}</span>
              </div>
              {sendData.note && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Note:</span>
                  <span className="font-medium">{sendData.note}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleSend}
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Send Money'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Receive Money Modal Component
const ReceiveMoneyModal = ({ onClose, onGenerateRequest }) => {
  const [receiveData, setReceiveData] = useState({
    amount: '',
    description: '',
    expiryMinutes: 30
  })
  const [loading, setLoading] = useState(false)
  const [qrCode, setQrCode] = useState(null)

  const generatePaymentRequest = async () => {
    setLoading(true)
    try {
      const result = await WalletService.generatePaymentRequest(
        parseFloat(receiveData.amount),
        receiveData.description,
        receiveData.expiryMinutes
      )
      
      if (result.success) {
        setQrCode(result.qr_code)
        onGenerateRequest(result)
        NotificationService.showNotification('Payment Request Created', {
          body: 'Share the QR code or link to receive payment'
        })
      }
    } catch (error) {
      NotificationService.showNotification('Request Failed', {
        body: 'Failed to generate payment request'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Receive Money</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <Plus className="rotate-45" size={24} />
          </button>
        </div>

        {!qrCode ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (NPR)</label>
              <input
                type="number"
                value={receiveData.amount}
                onChange={(e) => setReceiveData(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <input
                type="text"
                value={receiveData.description}
                onChange={(e) => setReceiveData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="What is this payment for?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expires in</label>
              <select
                value={receiveData.expiryMinutes}
                onChange={(e) => setReceiveData(prev => ({ ...prev, expiryMinutes: parseInt(e.target.value) }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={60}>1 hour</option>
                <option value={240}>4 hours</option>
                <option value={1440}>24 hours</option>
              </select>
            </div>

            <button
              onClick={generatePaymentRequest}
              disabled={loading || !receiveData.amount}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Payment Request'}
            </button>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="bg-gray-100 p-8 rounded-lg">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-sm text-gray-600">QR Code would appear here</p>
              <p className="text-xs text-gray-500 mt-2">Scan with any payment app</p>
            </div>
            
            <div className="space-y-2">
              <p className="font-medium">NPR {parseFloat(receiveData.amount).toLocaleString()}</p>
              <p className="text-sm text-gray-600">{receiveData.description}</p>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary">Share Link</button>
              <button className="flex-1 btn-primary">Copy Link</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Cross-Platform Services Modal Component
const CrossPlatformModal = ({ services, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Supported Payment Services</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <Plus className="rotate-45" size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600">
            NepalPay supports seamless money transfers with these payment platforms:
          </p>

          <div className="grid gap-4">
            {services.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{service.logo}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-600 capitalize">{service.type.replace('_', ' ')}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        {service.supported_operations.includes('send') && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            Send Money
                          </span>
                        )}
                        {service.supported_operations.includes('receive') && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Receive Money
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <div>Send Fee: NPR {service.fees.send}</div>
                    <div>Receive Fee: NPR {service.fees.receive}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">How it works:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Connect your NepalPay account with other payment services</li>
              <li>• Send money directly from NepalPay to any supported platform</li>
              <li>• Receive money from other platforms into your NepalPay wallet</li>
              <li>• All transactions are secured with bank-level encryption</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Wallets