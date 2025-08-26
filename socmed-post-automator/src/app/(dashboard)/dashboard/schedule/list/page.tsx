'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { PlatformBadge } from '@/components/schedule/PlatformBadge';
import Link from 'next/link';
import { format, addDays } from 'date-fns';

// Mock data for scheduled posts
const mockScheduledPosts = [
  {
    id: '1',
    body: 'Check out our latest product update! #innovation #product',
    platforms: ['TWITTER', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 1).setHours(10, 30),
    status: 'SCHEDULED'
  },
  {
    id: '2',
    body: 'Join us for a webinar on social media strategy this Thursday at 2PM EST. Register now at our website!',
    platforms: ['TWITTER', 'META', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 3).setHours(14, 0),
    status: 'SCHEDULED'
  },
  {
    id: '3',
    body: "We're excited to announce our new partnership with @techcompany! Together, we'll be working on groundbreaking solutions for digital marketing.",
    platforms: ['TWITTER'],
    scheduledFor: addDays(new Date(), 5).setHours(9, 0),
    status: 'SCHEDULED'
  },
  {
    id: '4',
    body: 'Last week\'s post about our company culture received amazing engagement. Thank you for your support!',
    platforms: ['LINKEDIN', 'META'],
    scheduledFor: addDays(new Date(), -2).setHours(15, 45),
    status: 'PUBLISHED'
  },
];

export default function ScheduleListPage() {
  const [filter, setFilter] = useState('all');

  const filteredPosts = mockScheduledPosts.filter(post => {
    if (filter === 'all') return true;
    if (filter === 'published') return post.status === 'PUBLISHED';
    if (filter === 'scheduled') return post.status === 'SCHEDULED';
    return true;
  });

  return (
    <FadeIn>
      <div className="space-y-8">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Schedule</h1>
            <div className="flex gap-4">
              <div className="flex rounded-lg overflow-hidden border">
                <Link
                  href="/dashboard/schedule"
                  className="py-2 px-4 hover:bg-[var(--beige)]/10"
                >
                  Calendar
                </Link>
                <Link
                  href="/dashboard/schedule/list"
                  className="py-2 px-4 bg-[var(--beige)]/20 font-medium"
                >
                  List
                </Link>
              </div>
              <Link
                href="/dashboard/composer"
                className="btn bg-[var(--beige)] text-white hover:bg-[var(--accent)]"
              >
                Create Post
              </Link>
            </div>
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
                  onClick={() => setFilter('scheduled')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'scheduled' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Scheduled
                </button>
                <button
                  onClick={() => setFilter('published')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'published' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Published
                </button>
              </div>
              <input
                type="text"
                placeholder="Search posts..."
                className="px-3 py-2 border rounded-lg w-64"
              />
            </div>

            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-8 text-[var(--muted)]">
                  No posts found. Create a new post to get started.
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div 
                    key={post.id} 
                    className="p-4 border rounded-lg hover:bg-[var(--beige)]/5 transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="mb-2 line-clamp-2">{post.body}</p>
                        <div className="flex flex-wrap gap-2 items-center text-sm text-[var(--muted)]">
                          <div className="flex gap-1">
                            {post.platforms.map((platform) => (
                              <PlatformBadge key={platform} platform={platform} />
                            ))}
                          </div>
                          <span>•</span>
                          <span>
                            {post.status === 'PUBLISHED' 
                              ? `Published on ${format(new Date(post.scheduledFor), 'MMM d, yyyy \'at\' h:mm a')}` 
                              : `Scheduled for ${format(new Date(post.scheduledFor), 'MMM d, yyyy \'at\' h:mm a')}`}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        {post.status === 'SCHEDULED' && (
                          <>
                            <button className="p-2 rounded-lg hover:bg-[var(--beige)]/10">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                              </svg>
                            </button>
                            <button className="p-2 rounded-lg hover:bg-red-100 text-red-500">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </>
                        )}
                        <button className="p-2 rounded-lg hover:bg-[var(--beige)]/10">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
