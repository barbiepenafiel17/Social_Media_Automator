'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import Link from 'next/link';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  
  return (
    <FadeIn>
      <div className="space-y-8">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Settings</h1>
          </div>
        </SlideUp>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64">
            <AnimatedCard>
              <div className="p-4">
                <nav className="flex flex-col space-y-1">
                  <button
                    onClick={() => setActiveTab('general')}
                    className={`
                      px-4 py-2 rounded-lg text-left
                      ${activeTab === 'general' 
                        ? 'bg-[var(--beige)] text-white' 
                        : 'hover:bg-[var(--beige)]/10'}
                    `}
                  >
                    General
                  </button>
                  <button
                    onClick={() => setActiveTab('account')}
                    className={`
                      px-4 py-2 rounded-lg text-left
                      ${activeTab === 'account' 
                        ? 'bg-[var(--beige)] text-white' 
                        : 'hover:bg-[var(--beige)]/10'}
                    `}
                  >
                    Account
                  </button>
                  <button
                    onClick={() => setActiveTab('organization')}
                    className={`
                      px-4 py-2 rounded-lg text-left
                      ${activeTab === 'organization' 
                        ? 'bg-[var(--beige)] text-white' 
                        : 'hover:bg-[var(--beige)]/10'}
                    `}
                  >
                    Organization
                  </button>
                  <button
                    onClick={() => setActiveTab('connections')}
                    className={`
                      px-4 py-2 rounded-lg text-left
                      ${activeTab === 'connections' 
                        ? 'bg-[var(--beige)] text-white' 
                        : 'hover:bg-[var(--beige)]/10'}
                    `}
                  >
                    Social Connections
                  </button>
                  <button
                    onClick={() => setActiveTab('billing')}
                    className={`
                      px-4 py-2 rounded-lg text-left
                      ${activeTab === 'billing' 
                        ? 'bg-[var(--beige)] text-white' 
                        : 'hover:bg-[var(--beige)]/10'}
                    `}
                  >
                    Billing
                  </button>
                </nav>
              </div>
            </AnimatedCard>
          </div>

          {/* Content */}
          <div className="flex-1">
            <AnimatedCard>
              <div className="p-6">
                {activeTab === 'general' && (
                  <div>
                    <h2 className="text-xl font-medium mb-6">General Settings</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Time Zone
                        </label>
                        <select className="w-full p-2 border rounded-lg">
                          <option value="utc">UTC</option>
                          <option value="est">Eastern Time (EST)</option>
                          <option value="cst">Central Time (CST)</option>
                          <option value="mst">Mountain Time (MST)</option>
                          <option value="pst">Pacific Time (PST)</option>
                        </select>
                        <p className="text-xs text-[var(--muted)] mt-1">
                          This affects how times are displayed and scheduled.
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Date Format
                        </label>
                        <select className="w-full p-2 border rounded-lg">
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Notifications
                        </label>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <input 
                              type="checkbox" 
                              id="post-published" 
                              className="mr-2"
                              defaultChecked
                            />
                            <label htmlFor="post-published">
                              When a post is published
                            </label>
                          </div>
                          <div className="flex items-center">
                            <input 
                              type="checkbox" 
                              id="post-failed" 
                              className="mr-2"
                              defaultChecked
                            />
                            <label htmlFor="post-failed">
                              When a post fails to publish
                            </label>
                          </div>
                          <div className="flex items-center">
                            <input 
                              type="checkbox" 
                              id="weekly-summary" 
                              className="mr-2"
                              defaultChecked
                            />
                            <label htmlFor="weekly-summary">
                              Weekly summary of activity
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'connections' && (
                  <div>
                    <h2 className="text-xl font-medium mb-6">Social Connections</h2>
                    <div className="space-y-6">
                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-[#1DA1F2] rounded-lg flex items-center justify-center text-white">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                              </svg>
                            </div>
                            <div className="ml-4">
                              <h3 className="font-medium">Twitter</h3>
                              <p className="text-sm text-[var(--muted)]">@yourbrand</p>
                            </div>
                          </div>
                          <div>
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Connected</span>
                          </div>
                        </div>
                        <div className="mt-4 flex justify-end">
                          <button className="text-sm text-red-500 hover:underline">Disconnect</button>
                        </div>
                      </div>

                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-[#4267B2] rounded-lg flex items-center justify-center text-white">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                              </svg>
                            </div>
                            <div className="ml-4">
                              <h3 className="font-medium">Meta (Facebook)</h3>
                              <p className="text-sm text-[var(--muted)]">Your Brand Page</p>
                            </div>
                          </div>
                          <div>
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Connected</span>
                          </div>
                        </div>
                        <div className="mt-4 flex justify-end">
                          <button className="text-sm text-red-500 hover:underline">Disconnect</button>
                        </div>
                      </div>

                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-[#0077B5] rounded-lg flex items-center justify-center text-white">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                              </svg>
                            </div>
                            <div className="ml-4">
                              <h3 className="font-medium">LinkedIn</h3>
                              <p className="text-sm text-[var(--muted)]">Company Page</p>
                            </div>
                          </div>
                          <div>
                            <button className="px-3 py-1 bg-[var(--beige)] text-white rounded-lg text-sm">
                              Connect
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'account' && (
                  <div>
                    <h2 className="text-xl font-medium mb-6">Account Settings</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          className="w-full p-2 border rounded-lg"
                          defaultValue="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          className="w-full p-2 border rounded-lg"
                          defaultValue="john.doe@example.com"
                        />
                      </div>

                      <div className="pt-4">
                        <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                          Update Profile
                        </button>
                      </div>

                      <div className="border-t pt-6 mt-6">
                        <h3 className="text-lg font-medium mb-4">Change Password</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Current Password
                            </label>
                            <input 
                              type="password" 
                              className="w-full p-2 border rounded-lg"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">
                              New Password
                            </label>
                            <input 
                              type="password" 
                              className="w-full p-2 border rounded-lg"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Confirm New Password
                            </label>
                            <input 
                              type="password" 
                              className="w-full p-2 border rounded-lg"
                            />
                          </div>

                          <div className="pt-2">
                            <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                              Change Password
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'organization' && (
                  <div>
                    <h2 className="text-xl font-medium mb-6">Organization Settings</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Organization Name
                        </label>
                        <input 
                          type="text" 
                          className="w-full p-2 border rounded-lg"
                          defaultValue="Your Brand"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Website
                        </label>
                        <input 
                          type="url" 
                          className="w-full p-2 border rounded-lg"
                          defaultValue="https://yourbrand.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Team Members
                        </label>
                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Role</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              <tr>
                                <td className="px-4 py-3">John Doe</td>
                                <td className="px-4 py-3">john.doe@example.com</td>
                                <td className="px-4 py-3">Admin</td>
                                <td className="px-4 py-3">
                                  <button className="text-sm text-red-500 hover:underline">Remove</button>
                                </td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3">Jane Smith</td>
                                <td className="px-4 py-3">jane.smith@example.com</td>
                                <td className="px-4 py-3">Editor</td>
                                <td className="px-4 py-3">
                                  <button className="text-sm text-red-500 hover:underline">Remove</button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div>
                        <button className="px-4 py-2 border border-[var(--beige)] text-[var(--beige)] rounded-lg hover:bg-[var(--beige)]/10">
                          Invite New Member
                        </button>
                      </div>

                      <div className="pt-4">
                        <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'billing' && (
                  <div>
                    <h2 className="text-xl font-medium mb-6">Billing</h2>
                    <div className="space-y-6">
                      <div className="bg-[var(--beige)]/10 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-medium">Current Plan</h3>
                            <p className="text-sm">Pro Plan - $29/month</p>
                          </div>
                          <button className="px-3 py-1 bg-[var(--beige)] text-white rounded-lg text-sm">
                            Upgrade
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-3">Payment Method</h3>
                        <div className="border rounded-lg p-4 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-6 bg-blue-500 rounded"></div>
                            <div className="ml-3">
                              <p>•••• •••• •••• 4242</p>
                              <p className="text-sm text-[var(--muted)]">Expires 12/2025</p>
                            </div>
                          </div>
                          <button className="text-sm text-[var(--beige)] hover:underline">
                            Edit
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-3">Billing History</h3>
                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium">Date</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Amount</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-2 text-left text-sm font-medium">Invoice</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              <tr>
                                <td className="px-4 py-3">May 1, 2023</td>
                                <td className="px-4 py-3">$29.00</td>
                                <td className="px-4 py-3">
                                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Paid</span>
                                </td>
                                <td className="px-4 py-3">
                                  <button className="text-sm text-[var(--beige)] hover:underline">Download</button>
                                </td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3">Apr 1, 2023</td>
                                <td className="px-4 py-3">$29.00</td>
                                <td className="px-4 py-3">
                                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Paid</span>
                                </td>
                                <td className="px-4 py-3">
                                  <button className="text-sm text-[var(--beige)] hover:underline">Download</button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
