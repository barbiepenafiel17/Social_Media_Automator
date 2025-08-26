'use client';

import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <FadeIn>
      <div className="space-y-8">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Welcome to your dashboard</h1>
            <Link
              href="/dashboard/composer"
              className="btn bg-[var(--beige)] text-white hover:bg-[var(--accent)]"
            >
              Create Post
            </Link>
          </div>
        </SlideUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatedCard>
            <div className="p-6">
              <h3 className="text-lg font-medium">Next Scheduled</h3>
              <p className="text-[var(--muted)] mt-1">You have no scheduled posts</p>
              <div className="mt-4">
                <Link
                  href="/dashboard/composer"
                  className="text-[var(--accent)] text-sm hover:underline"
                >
                  Create your first post →
                </Link>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard>
            <div className="p-6">
              <h3 className="text-lg font-medium">Connected Accounts</h3>
              <p className="text-[var(--muted)] mt-1">No accounts connected</p>
              <div className="mt-4">
                <Link
                  href="/dashboard/settings/accounts"
                  className="text-[var(--accent)] text-sm hover:underline"
                >
                  Connect your accounts →
                </Link>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard>
            <div className="p-6">
              <h3 className="text-lg font-medium">Pending Approvals</h3>
              <p className="text-[var(--muted)] mt-1">No pending approvals</p>
              <div className="mt-4">
                <Link
                  href="/dashboard/approvals"
                  className="text-[var(--accent)] text-sm hover:underline"
                >
                  View approvals →
                </Link>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <AnimatedCard>
          <div className="p-6">
            <h2 className="text-xl font-medium mb-4">Getting Started</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-[var(--beige)]/20 text-[var(--accent)] flex items-center justify-center mr-3">
                    1
                  </div>
                  <h3 className="font-medium">Connect your accounts</h3>
                </div>
                <p className="text-[var(--muted)] ml-11">
                  Link your social media accounts to get started.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-[var(--beige)]/20 text-[var(--accent)] flex items-center justify-center mr-3">
                    2
                  </div>
                  <h3 className="font-medium">Create your first post</h3>
                </div>
                <p className="text-[var(--muted)] ml-11">
                  Compose and schedule your content across platforms.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-[var(--beige)]/20 text-[var(--accent)] flex items-center justify-center mr-3">
                    3
                  </div>
                  <h3 className="font-medium">Upload media assets</h3>
                </div>
                <p className="text-[var(--muted)] ml-11">
                  Add images and videos to your media library.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-[var(--beige)]/20 text-[var(--accent)] flex items-center justify-center mr-3">
                    4
                  </div>
                  <h3 className="font-medium">Review analytics</h3>
                </div>
                <p className="text-[var(--muted)] ml-11">
                  Track engagement across your social platforms.
                </p>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
