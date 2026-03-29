import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Server, 
  Phone, 
  Key, 
  Check, 
  Copy, 
  ChevronRight, 
  ChevronLeft,
  Loader2,
  MessageSquare
} from 'lucide-react'
import toast from 'react-hot-toast'
import { whatsappAPI } from '../services/api'
import { useStore } from '../store/useStore'

const steps = [
  { id: 1, title: 'Choose Server', icon: Server },
  { id: 2, title: 'Enter Details', icon: Phone },
  { id: 3, title: 'Connect', icon: Key },
]

const mockServers = [
  { id: 'server-1', name: 'US East', location: 'New York', status: 'online', ping: '24ms' },
  { id: 'server-2', name: 'US West', location: 'San Francisco', status: 'online', ping: '45ms' },
  { id: 'server-3', name: 'EU Central', location: 'Frankfurt', status: 'online', ping: '62ms' },
  { id: 'server-4', name: 'Asia Pacific', location: 'Singapore', status: 'maintenance', ping: '--' },
]

export default function GetStarted() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedServer, setSelectedServer] = useState(null)
  const [formData, setFormData] = useState({ countryCode: '+1', phoneNumber: '' })
  const [pairingCode, setPairingCode] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { setPairingCode: saveCode, setConnectionStatus } = useStore()

  const handleServerSelect = (server) => {
    if (server.status === 'maintenance') {
      toast.error('This server is under maintenance')
      return
    }
    setSelectedServer(server)
  }

  const handleGenerateCode = async () => {
    if (!formData.phoneNumber) {
      toast.error('Please enter your phone number')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      console.log('Sending request:', {
        phoneNumber: formData.phoneNumber,
        countryCode: formData.countryCode,
        server: selectedServer.id
      })
      
      const response = await whatsappAPI.connect({
        phoneNumber: formData.phoneNumber,
        countryCode: formData.countryCode,
        server: selectedServer.id
      })
      
      console.log('Response received:', response.data)
      
      if (response.data.success) {
        const code = response.data.pairingCode || response.data.code
        setPairingCode(code)
        saveCode(code)
        setConnectionStatus('connecting')
        toast.success('Pairing code generated!')
      } else {
        setError(response.data.error || 'Failed to generate code')
        toast.error(response.data.error || 'Failed to generate code')
      }
    } catch (error) {
      console.error('Error:', error)
      const errorMsg = error.response?.data?.error || error.message || 'Failed to generate code'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const copyCode = () => {
    navigator.clipboard.writeText(pairingCode)
    toast.success('Code copied to clipboard!')
  }

  const nextStep = () => {
    if (currentStep === 1 && !selectedServer) {
      toast.error('Please select a server')
      return
    }
    if (currentStep === 2 && !formData.phoneNumber) {
      toast.error('Please enter your phone number')
      return
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToDashboard = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Get Started</h1>
          <p className="text-dark-600">Connect your WhatsApp in 3 simple steps</p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, idx) => {
            const Icon = step.icon
            const isActive = step.id === currentStep
            const isCompleted = step.id < currentStep
            
            return (
              <div key={step.id} className="flex items-center">
                <motion.div
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    backgroundColor: isActive ? '#22c55e' : isCompleted ? '#16a34a' : '#334155'
                  }}
                  className="w-12 h-12 rounded-full flex items-center justify-center relative"
                >
                  <Icon className="w-5 h-5 text-white" />
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-white" />
                    </motion.div>
                  )}
                </motion.div>
                {idx < steps.length - 1 && (
                  <div className={`w-24 h-1 mx-2 rounded-full ${
                    isCompleted ? 'bg-emerald-500' : 'bg-dark-700'
                  }`} />
                )}
              </div>
            )
          })}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-strong rounded-2xl p-8"
          >
            {currentStep === 1 && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Select a Server</h2>
                <div className="grid gap-4">
                  {mockServers.map((server) => (
                    <div
                      key={server.id}
                      onClick={() => handleServerSelect(server)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        selectedServer?.id === server.id
                          ? 'border-primary-500 bg-primary-500/10'
                          : 'border-dark-700 hover:border-dark-600 bg-dark-800'
                      } ${server.status === 'maintenance' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${
                            server.status === 'online' ? 'bg-emerald-500' : 'bg-yellow-500'
                          }`} />
                          <div>
                            <p className="font-medium">{server.name}</p>
                            <p className="text-sm text-dark-600">{server.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-primary-400">{server.ping}</p>
                          <p className="text-xs text-dark-600 capitalize">{server.status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Enter Your Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Country Code</label>
                    <select
                      value={formData.countryCode}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      className="input-field"
                    >
                      <option value="+1">🇺🇸 +1 (USA)</option>
                      <option value="+44">🇬🇧 +44 (UK)</option>
                      <option value="+91">🇮🇳 +91 (India)</option>
                      <option value="+234">🇳🇬 +234 (Nigeria)</option>
                      <option value="+92">🇵🇰 +92 (Pakistan)</option>
                      <option value="+62">🇮🇩 +62 (Indonesia)</option>
                      <option value="+55">🇧🇷 +55 (Brazil)</option>
                      <option value="+86">🇨🇳 +86 (China)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="1234567890"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="input-field"
                    />
                    <p className="text-xs text-dark-600 mt-2">
                      Enter number without country code or + symbol
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Connect WhatsApp</h2>
                
                {error && (
                  <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                    {error}
                  </div>
                )}
                
                {!pairingCode ? (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 rounded-full bg-primary-500/10 flex items-center justify-center mx-auto mb-6">
                      <MessageSquare className="w-10 h-10 text-primary-500" />
                    </div>
                    <p className="text-dark-600 mb-6">
                      Click below to generate your WhatsApp pairing code
                    </p>
                    <button
                      onClick={handleGenerateCode}
                      disabled={loading}
                      className="btn-primary flex items-center gap-2 mx-auto"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          Generate Pairing Code
                          <Key className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="mb-6">
                      <p className="text-dark-600 mb-4">Your pairing code:</p>
                      <div className="inline-flex items-center gap-4 p-6 bg-dark-900 rounded-2xl border-2 border-dashed border-primary-500/50">
                        <span className="text-4xl font-mono font-bold tracking-widest text-primary-400">
                          {pairingCode}
                        </span>
                        <button
                          onClick={copyCode}
                          className="p-2 hover:bg-dark-800 rounded-lg transition-colors"
                          title="Copy code"
                        >
                          <Copy className="w-5 h-5 text-dark-600" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm text-dark-600 mb-6">
                      <p>1. Open WhatsApp on your phone</p>
                      <p>2. Go to Settings → Linked Devices</p>
                      <p>3. Tap "Link with Phone Number"</p>
                      <p>4. Enter the code above</p>
                    </div>

                    <button
                      onClick={goToDashboard}
                      className="btn-primary"
                    >
                      Go to Dashboard
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentStep === 1
                ? 'opacity-50 cursor-not-allowed text-dark-600'
                : 'text-white hover:bg-dark-800'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          
          {currentStep < 3 && (
            <button
              onClick={nextStep}
              className="btn-primary flex items-center gap-2"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
