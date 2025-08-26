'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import Link from 'next/link';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

// Mock data for scheduled posts
const mockScheduledPosts = [
  {
    id: '1',
    body: 'Check out our latest product update!',
    platforms: ['TWITTER', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 1).setHours(10, 30),
  },
  {
    id: '2',
    body: 'Join us for a webinar on social media strategy',
    platforms: ['TWITTER', 'META', 'LINKEDIN'],
    scheduledFor: addDays(new Date(), 3).setHours(14, 0),
  },
];

export default function SchedulePage() {
  const today = new Date();
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(today, { weekStartsOn: 1 }));
  
  const weekDays = eachDayOfInterval({
    start: currentWeekStart,
    end: endOfWeek(currentWeekStart, { weekStartsOn: 1 }),
  });

  const goToPreviousWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, -7));
  };

  const goToNextWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, 7));
  };

  const getPostsForDay = (day: Date) => {
    return mockScheduledPosts.filter((post) => 
      isSameDay(new Date(post.scheduledFor), day)
    );
  };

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
                  className="py-2 px-4 bg-[var(--beige)]/20 font-medium"
                >
                  Calendar
                </Link>
                <Link
                  href="/dashboard/schedule/list"
                  className="py-2 px-4 hover:bg-[var(--beige)]/10"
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
              <h2 className="text-xl font-medium">
                {format(currentWeekStart, 'MMMM yyyy')}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={goToPreviousWeek}
                  className="p-2 rounded-lg hover:bg-[var(--beige)]/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button
                  className="px-3 py-1 rounded-lg hover:bg-[var(--beige)]/10"
                  onClick={() => setCurrentWeekStart(startOfWeek(today, { weekStartsOn: 1 }))}
                >
                  Today
                </button>
                <button
                  onClick={goToNextWeek}
                  className="p-2 rounded-lg hover:bg-[var(--beige)]/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-4">
              {/* Days of the week */}
              {weekDays.map((day) => (
                <div key={day.toString()} className="text-center">
                  <div className="text-[var(--muted)] text-sm mb-1">
                    {format(day, 'EEE')}
                  </div>
                  <div className={`
                    h-8 w-8 rounded-full flex items-center justify-center mx-auto
                    ${isSameDay(day, today) 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'}
                  `}>
                    {format(day, 'd')}
                  </div>
                </div>
              ))}

              {/* Calendar grid */}
              {weekDays.map((day) => (
                <div key={`content-${day.toString()}`} className="min-h-[150px] border-t mt-2 pt-2">
                  {getPostsForDay(day).map((post) => (
                    <div 
                      key={post.id}
                      className="mb-2 p-2 rounded-lg bg-[var(--beige)]/10 border border-[var(--beige)]/20 text-sm hover:bg-[var(--beige)]/20 cursor-pointer"
                    >
                      <div className="font-medium">{format(new Date(post.scheduledFor), 'h:mm a')}</div>
                      <div className="truncate">{post.body}</div>
                      <div className="flex gap-1 mt-1">
                        {post.platforms.map((platform) => (
                          <div 
                            key={platform}
                            className="h-2 w-2 rounded-full"
                            style={{ 
                              backgroundColor: 
                                platform === 'TWITTER' ? '#1DA1F2' : 
                                platform === 'META' ? '#4267B2' : 
                                '#0077B5'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
