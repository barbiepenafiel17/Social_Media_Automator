'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { Platform, PlatformBadge } from '@/components/composer/PlatformBadge';
import { SchedulerPicker } from '@/components/composer/SchedulerPicker';
import Link from 'next/link';

export default function ComposerPage() {
  const [post, setPost] = useState({
    body: '',
    platforms: [] as Platform[],
    scheduledFor: null as Date | null,
  });

  const [selectedTab, setSelectedTab] = useState<'compose' | 'preview'>('compose');

  const togglePlatform = (platform: Platform) => {
    if (post.platforms.includes(platform)) {
      setPost({
        ...post,
        platforms: post.platforms.filter((p) => p !== platform),
      });
    } else {
      setPost({
        ...post,
        platforms: [...post.platforms, platform],
      });
    }
  };

  const handleSchedule = (date: Date) => {
    setPost({
      ...post,
      scheduledFor: date,
    });
  };

  // Calculate character count and limit based on selected platforms
  const getCharacterInfo = () => {
    const limit = post.platforms.includes('TWITTER') ? 280 : 2200;
    const count = post.body.length;
    const isExceeded = count > limit;
    
    return { count, limit, isExceeded };
  };

  const { count, limit, isExceeded } = getCharacterInfo();

  return (
    <FadeIn>
      <div className="space-y-8 max-w-4xl mx-auto">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">New Post</h1>
            <div className="flex gap-2">
              <Link href="/dashboard" className="btn border">
                Cancel
              </Link>
              <button 
                className="btn bg-[var(--beige)] text-white hover:bg-[var(--accent)]"
                disabled={post.body.length === 0 || post.platforms.length === 0 || isExceeded}
              >
                {post.scheduledFor ? 'Schedule' : 'Post Now'}
              </button>
            </div>
          </div>
        </SlideUp>

        <AnimatedCard>
          <div className="p-6">
            <div className="flex gap-3 mb-6">
              <button
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTab === 'compose' 
                    ? 'bg-[var(--beige)]/20 font-medium' 
                    : 'hover:bg-[var(--beige)]/10'
                }`}
                onClick={() => setSelectedTab('compose')}
              >
                Compose
              </button>
              <button
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTab === 'preview' 
                    ? 'bg-[var(--beige)]/20 font-medium' 
                    : 'hover:bg-[var(--beige)]/10'
                }`}
                onClick={() => setSelectedTab('preview')}
                disabled={post.platforms.length === 0}
              >
                Preview
              </button>
            </div>

            {selectedTab === 'compose' ? (
              <div className="space-y-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <button
                      onClick={() => togglePlatform('TWITTER')}
                      className={`btn ${
                        post.platforms.includes('TWITTER')
                          ? 'bg-[var(--beige)]/20 border-[var(--beige)]'
                          : 'bg-white/50'
                      }`}
                    >
                      <PlatformBadge kind="TWITTER" />
                    </button>
                    <button
                      onClick={() => togglePlatform('META')}
                      className={`btn ${
                        post.platforms.includes('META')
                          ? 'bg-[var(--beige)]/20 border-[var(--beige)]'
                          : 'bg-white/50'
                      }`}
                    >
                      <PlatformBadge kind="META" />
                    </button>
                    <button
                      onClick={() => togglePlatform('LINKEDIN')}
                      className={`btn ${
                        post.platforms.includes('LINKEDIN')
                          ? 'bg-[var(--beige)]/20 border-[var(--beige)]'
                          : 'bg-white/50'
                      }`}
                    >
                      <PlatformBadge kind="LINKEDIN" />
                    </button>
                  </div>
                  
                  <textarea
                    value={post.body}
                    onChange={(e) => setPost({ ...post, body: e.target.value })}
                    placeholder="What would you like to share?"
                    className={`w-full h-40 p-4 rounded-xl border ${
                      isExceeded ? 'border-red-500' : 'border-[var(--beige)]/20'
                    } focus:ring-2 focus:ring-[var(--beige)] focus:outline-none bg-white/80`}
                  />
                  
                  <div className={`text-right text-sm mt-2 ${
                    isExceeded ? 'text-red-500' : 'text-[var(--muted)]'
                  }`}>
                    {count}/{limit} characters
                  </div>
                </div>
                
                <div className="border-t border-[var(--beige)]/10 pt-6">
                  <h3 className="font-medium mb-3">Media</h3>
                  <div className="bg-[var(--beige)]/5 border border-dashed border-[var(--beige)]/20 rounded-xl p-8 text-center">
                    <div className="text-[var(--muted)]">
                      Drag & drop or click to upload
                    </div>
                    <button className="mt-4 btn border bg-white/50">
                      Select Files
                    </button>
                  </div>
                </div>
                
                <div className="border-t border-[var(--beige)]/10 pt-6">
                  <h3 className="font-medium mb-3">When to post</h3>
                  <div className="flex gap-4 items-center">
                    <button className="btn bg-white/50">Post Now</button>
                    <span className="text-[var(--muted)]">or</span>
                    <SchedulerPicker onChange={handleSchedule} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="font-medium mb-3">Preview</h3>
                
                {post.platforms.map((platform) => (
                  <div key={platform} className="border rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <PlatformBadge kind={platform} />
                      <span className="text-sm text-[var(--muted)]">Preview</span>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <p className="whitespace-pre-wrap">{post.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
