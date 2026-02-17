import { useState } from 'react'
import {
    User,
    Settings as SettingsIcon,
    Bell,
    Shield,
    Globe,
    Save,
    Camera,
    Mail,
    Smartphone,
    ChevronRight
} from 'lucide-react'
import './Settings.css'

function Settings() {
    const [activeTab, setActiveTab] = useState('general')

    const tabs = [
        { id: 'general', label: 'General', icon: SettingsIcon },
        { id: 'profile', label: 'User Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
    ]

    const renderTabContent = () => {
        switch (activeTab) {
            case 'general':
                return (
                    <div className="settings-tab-content">
                        <div className="settings-section">
                            <h3>System Configuration</h3>
                            <div className="settings-form-grid">
                                <div className="form-group">
                                    <label>System Name</label>
                                    <input type="text" defaultValue="BevFlow ERP" />
                                </div>
                                <div className="form-group">
                                    <label>Logo URL</label>
                                    <input type="text" placeholder="/assets/logo.png" />
                                </div>
                                <div className="form-group">
                                    <label>Timezone</label>
                                    <select defaultValue="UTC+5:30">
                                        <option>UTC+5:30 (IST)</option>
                                        <option>UTC+0:00 (GMT)</option>
                                        <option>UTC-5:00 (EST)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>System Language</label>
                                    <select defaultValue="en">
                                        <option value="en">English (US)</option>
                                        <option value="es">Spanish</option>
                                        <option value="fr">French</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="settings-section">
                            <h3>Regional Settings</h3>
                            <div className="settings-form-grid">
                                <div className="form-group">
                                    <label>Currency</label>
                                    <select defaultValue="INR">
                                        <option value="INR">INR (₹)</option>
                                        <option value="USD">USD ($)</option>
                                        <option value="EUR">EUR (€)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Date Format</label>
                                    <select defaultValue="DD/MM/YYYY">
                                        <option>DD/MM/YYYY</option>
                                        <option>MM/DD/YYYY</option>
                                        <option>YYYY-MM-DD</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 'profile':
                return (
                    <div className="settings-tab-content">
                        <div className="profile-header-section">
                            <div className="avatar-upload">
                                <div className="avatar-preview">
                                    <User size={40} color="#64748B" />
                                </div>
                                <button className="avatar-edit-btn">
                                    <Camera size={16} />
                                </button>
                            </div>
                            <div className="profile-info-summary">
                                <h2>Admin User</h2>
                                <p>System Administrator</p>
                            </div>
                        </div>
                        <div className="settings-section">
                            <h3>Personal Information</h3>
                            <div className="settings-form-grid">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" defaultValue="Admin User" />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" defaultValue="admin@bevflow.com" />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="tel" defaultValue="+1 234 567 890" />
                                </div>
                                <div className="form-group">
                                    <label>Department</label>
                                    <input type="text" defaultValue="Management" />
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 'notifications':
                return (
                    <div className="settings-tab-content">
                        <div className="settings-section">
                            <h3>Email Notifications</h3>
                            <div className="notification-list">
                                <div className="notification-item">
                                    <div className="notif-info">
                                        <h4>Production Alerts</h4>
                                        <p>Get notified when production batches are delayed or completed.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                                <div className="notification-item">
                                    <div className="notif-info">
                                        <h4>Inventory Updates</h4>
                                        <p>Receive alerts when stock levels are low.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                                <div className="notification-item">
                                    <div className="notif-info">
                                        <h4>Security Alerts</h4>
                                        <p>Emails about new login attempts and security changes.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 'security':
                return (
                    <div className="settings-tab-content">
                        <div className="settings-section">
                            <h3>Password Management</h3>
                            <div className="settings-form-grid half">
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <input type="password" placeholder="••••••••" />
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input type="password" placeholder="New password" />
                                </div>
                                <div className="form-group">
                                    <label>Confirm New Password</label>
                                    <input type="password" placeholder="Confirm password" />
                                </div>
                            </div>
                            <button className="change-password-btn">Update Password</button>
                        </div>
                        <div className="settings-section">
                            <h3>Two-Factor Authentication</h3>
                            <div className="notification-item">
                                <div className="notif-info">
                                    <h4>SMS Recovery</h4>
                                    <p>Use your phone to verify logins.</p>
                                </div>
                                <button className="btn-secondary small">Enable</button>
                            </div>
                            <div className="notification-item">
                                <div className="notif-info">
                                    <h4>Authenticator App</h4>
                                    <p>Use Google Authenticator or Authy.</p>
                                </div>
                                <button className="btn-secondary small">Setup</button>
                            </div>
                        </div>
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div className="settings-panel">
            <div className="settings-header">
                <div className="header-info">
                    <h1>Settings</h1>
                    <p>Manage your account preferences and system configuration</p>
                </div>
                <button className="save-settings-btn">
                    <Save size={18} />
                    <span>Save Changes</span>
                </button>
            </div>

            <div className="settings-container">
                <aside className="settings-sidebar">
                    {tabs.map(tab => {
                        const Icon = tab.icon
                        return (
                            <button
                                key={tab.id}
                                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <Icon size={20} />
                                <span>{tab.label}</span>
                                <ChevronRight size={16} className="arrow" />
                            </button>
                        )
                    })}
                </aside>

                <main className="settings-main">
                    {renderTabContent()}
                </main>
            </div>
        </div>
    )
}

export default Settings
