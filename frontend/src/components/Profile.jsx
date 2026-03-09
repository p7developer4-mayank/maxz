import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
    const { user, loading: authLoading, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        bio: user?.bio || ''
    });

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const handleEditProfile = () => {
        setIsEditing(true);
        setEditForm({
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
            bio: user?.bio || ''
        });
    };

    const handleSaveProfile = () => {
        // TODO: Implement profile update API call
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
    };

    const handleInputChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    if (authLoading) return <div className="profile-loading">Loading...</div>;
    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="profile-avatar">
                    {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                </div>
                <h2>{user.name || 'User'}</h2>
                <p className="profile-email">{user.email}</p>
                <div className="profile-badge">Verified Member</div>
                
                <div className="profile-tabs">
                    <button 
                        className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        Overview
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        Orders
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        Settings
                    </button>
                </div>
            </div>

            <div className="profile-content">
                {activeTab === 'overview' && (
                    <div className="tab-content">
                        <div className="profile-card">
                            <h3>Account Overview</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="info-label">Member Since</span>
                                    <span className="info-value">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Account Status</span>
                                    <span className="info-value status-active">Active</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Total Orders</span>
                                    <span className="info-value">24</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Total Spent</span>
                                    <span className="info-value">$3,456</span>
                                </div>
                            </div>
                        </div>

                        <div className="profile-card">
                            <h3>Recent Activity</h3>
                            <div className="activity-list">
                                <div className="activity-item">
                                    <div className="activity-icon">📦</div>
                                    <div className="activity-details">
                                        <p>Order #1234 shipped</p>
                                        <span className="activity-time">2 hours ago</span>
                                    </div>
                                </div>
                                <div className="activity-item">
                                    <div className="activity-icon">💳</div>
                                    <div className="activity-details">
                                        <p>Payment method updated</p>
                                        <span className="activity-time">1 day ago</span>
                                    </div>
                                </div>
                                <div className="activity-item">
                                    <div className="activity-icon">🎉</div>
                                    <div className="activity-details">
                                        <p>Birthday reward earned</p>
                                        <span className="activity-time">3 days ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="tab-content">
                        <div className="profile-card">
                            <h3>Order History</h3>
                            <div className="orders-list">
                                <div className="order-item">
                                    <div className="order-header">
                                        <span className="order-number">#1234</span>
                                        <span className="order-status delivered">Delivered</span>
                                    </div>
                                    <div className="order-details">
                                        <p>MacBook Pro M3 Max</p>
                                        <span className="order-date">Dec 15, 2023</span>
                                        <span className="order-amount">$2,999</span>
                                    </div>
                                </div>
                                <div className="order-item">
                                    <div className="order-header">
                                        <span className="order-number">#1233</span>
                                        <span className="order-status processing">Processing</span>
                                    </div>
                                    <div className="order-details">
                                        <p>Sony Alpha a7 IV</p>
                                        <span className="order-date">Dec 10, 2023</span>
                                        <span className="order-amount">$1,999</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="tab-content">
                        <div className="profile-card">
                            <div className="settings-header">
                                <h3>Account Settings</h3>
                                {!isEditing && (
                                    <button className="edit-btn" onClick={handleEditProfile}>
                                        Edit Profile
                                    </button>
                                )}
                            </div>
                            
                            {isEditing ? (
                                <div className="edit-form">
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={editForm.name}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={editForm.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={editForm.phone}
                                            onChange={handleInputChange}
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Bio</label>
                                        <textarea
                                            name="bio"
                                            value={editForm.bio}
                                            onChange={handleInputChange}
                                            rows="3"
                                            placeholder="Tell us about yourself..."
                                        />
                                    </div>
                                    <div className="form-actions">
                                        <button className="save-btn" onClick={handleSaveProfile}>
                                            Save Changes
                                        </button>
                                        <button className="cancel-btn" onClick={handleCancelEdit}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Full Name</span>
                                        <span className="info-value">{user.name}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Email</span>
                                        <span className="info-value">{user.email}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Phone</span>
                                        <span className="info-value">{user.phone || 'Not provided'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Bio</span>
                                        <span className="info-value">{user.bio || 'No bio added'}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="profile-card">
                            <h3>Preferences</h3>
                            <div className="preferences-list">
                                <div className="preference-item">
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider"></span>
                                    </label>
                                    <div className="preference-info">
                                        <p>Email Notifications</p>
                                        <span>Receive order updates and promotions</span>
                                    </div>
                                </div>
                                <div className="preference-item">
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider"></span>
                                    </label>
                                    <div className="preference-info">
                                        <p>SMS Notifications</p>
                                        <span>Get text alerts for important updates</span>
                                    </div>
                                </div>
                                <div className="preference-item">
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                    <div className="preference-info">
                                        <p>Two-Factor Authentication</p>
                                        <span>Add an extra layer of security</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="profile-actions">
                    <button className="action-btn settings-btn">
                        Help & Support
                    </button>
                    <button className="action-btn logout-btn" onClick={handleLogout}>
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
