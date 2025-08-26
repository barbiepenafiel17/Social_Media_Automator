'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { PlatformBadge } from '@/components/schedule/PlatformBadge';
import Link from 'next/link';
import { format, addDays } from 'date-fns';

// Mock data for pending approval posts
const mockPendingPosts = [
  {
    id: '1',
    body: 'Exciting news! We\'re launching our new product next week. Stay tuned for more details! #innovation #launch',
    platforms: ['TWITTER', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 3).setHours(10, 30),
    status: 'PENDING',
    author: 'Jane Smith',
    authorAvatar: 'https://randomuser.me/api/portraits/women/17.jpg',
    submittedAt: addDays(new Date(), -1).setHours(14, 15)
  },
  {
    id: '2',
    body: 'Join us for a free webinar on "The Future of Social Media Marketing" this Friday at 2PM EST. Register now at our website!',
    platforms: ['TWITTER', 'META', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 5).setHours(14, 0),
    status: 'PENDING',
    author: 'Michael Johnson',
    authorAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    submittedAt: addDays(new Date(), -2).setHours(9, 45)
  },
];

export default function ApprovalsPage() {
  const [filter, setFilter] = useState('all');

  return (
    <FadeIn>
      <div className="space-y-8">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Content Approvals</h1>
          </div>
        </SlideUp>

        <AnimatedCard>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-4">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'all' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'pending' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setFilter('approved')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'approved' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Approved
                </button>
                <button
                  onClick={() => setFilter('rejected')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'rejected' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Rejected
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {mockPendingPosts.length === 0 ? (
                <div className="text-center py-8 text-[var(--muted)]">
                  No posts pending approval.
                </div>
              ) : (
                mockPendingPosts.map((post) => (
                  <div 
                    key={post.id} 
                    className="border rounded-lg overflow-hidden"
                  >
                    <div className="p-4 border-b bg-[var(--beige)]/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full overflow-hidden">
                            <img 
                              src={post.authorAvatar} 
                              alt={post.author}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="ml-3">
                            <p className="font-medium">{post.author}</p>
                            <p className="text-sm text-[var(--muted)]">
                              Submitted {format(new Date(post.submittedAt), 'MMM d, yyyy \'at\' h:mm a')}
                            </p>
                          </div>
                        </div>
                        <div>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                            Pending Approval
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-4">
                        <p className="text-lg">{post.body}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 items-center text-sm text-[var(--muted)]">
                        <div className="flex gap-1">
                          {post.platforms.map((platform) => (
                            <PlatformBadge key={platform} platform={platform} size="md" />
                          ))}
                        </div>
                        <span>•</span>
                        <span>
                          Scheduled for {format(new Date(post.scheduledFor), 'MMM d, yyyy \'at\' h:mm a')}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 border-t bg-gray-50 flex justify-end space-x-4">
                      <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50">
                        Reject
                      </button>
                      <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                        Approve
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard>
          <div className="p-6">
            <h2 className="text-xl font-medium mb-4">Approval Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Require Approval For
                </label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="new-team-members" 
                      className="mr-2"
                      defaultChecked
                    />
                    <label htmlFor="new-team-members">
                      Posts created by new team members
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="all-posts" 
                      className="mr-2"
                    />
                    <label htmlFor="all-posts">
                      All posts
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="certain-keywords" 
                      className="mr-2"
                      defaultChecked
                    />
                    <label htmlFor="certain-keywords">
                      Posts containing certain keywords
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Approval Keywords (one per line)
                </label>
                <textarea
                  className="w-full p-2 border rounded-lg h-24"
                  defaultValue="announcement
launch
news
offer
discount
sale"
                ></textarea>
                <p className="text-xs text-[var(--muted)] mt-1">
                  Posts containing these keywords will require approval before publishing.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Approvers
                </label>
                <select className="w-full p-2 border rounded-lg">
                  <option value="admin">Admin Users Only</option>
                  <option value="editors">Editors and Admins</option>
                  <option value="custom">Custom User Selection</option>
                </select>
              </div>

              <div className="pt-4">
                <button className="px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                  Save Approval Settings
                </button>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
