'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import Link from 'next/link';
import Image from 'next/image';

// Mock data for media assets
const mockAssets = [
  {
    id: '1',
    name: 'Product Launch',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '2.4 MB',
    dimensions: '1920x1080',
    createdAt: '2023-05-01T10:30:00Z',
  },
  {
    id: '2',
    name: 'Team Photo',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '1.8 MB',
    dimensions: '1600x900',
    createdAt: '2023-05-10T14:00:00Z',
  },
  {
    id: '3',
    name: 'Office Tour',
    type: 'video',
    url: 'https://example.com/office-tour.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '24.6 MB',
    duration: '2:34',
    createdAt: '2023-05-15T09:00:00Z',
  },
  {
    id: '4',
    name: 'Company Logo',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '0.5 MB',
    dimensions: '512x512',
    createdAt: '2023-04-20T11:15:00Z',
  },
  {
    id: '5',
    name: 'Product Demo',
    type: 'video',
    url: 'https://example.com/product-demo.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '18.2 MB',
    duration: '1:45',
    createdAt: '2023-05-18T15:30:00Z',
  },
  {
    id: '6',
    name: 'Social Media Banner',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    size: '1.2 MB',
    dimensions: '1200x630',
    createdAt: '2023-05-05T08:45:00Z',
  },
];

export default function MediaLibraryPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'images' | 'videos'>('all');
  
  const filteredAssets = mockAssets.filter(asset => {
    if (filter === 'all') return true;
    if (filter === 'images') return asset.type === 'image';
    if (filter === 'videos') return asset.type === 'video';
    return true;
  });

  return (
    <FadeIn>
      <div className="space-y-8">
        <SlideUp>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Media Library</h1>
            <div className="flex gap-4">
              <div className="flex rounded-lg overflow-hidden border">
                <button
                  onClick={() => setView('grid')}
                  className={`
                    py-2 px-4
                    ${view === 'grid' 
                      ? 'bg-[var(--beige)]/20 font-medium' 
                      : 'hover:bg-[var(--beige)]/10'}
                  `}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`
                    py-2 px-4
                    ${view === 'list' 
                      ? 'bg-[var(--beige)]/20 font-medium' 
                      : 'hover:bg-[var(--beige)]/10'}
                  `}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <button
                className="btn bg-[var(--beige)] text-white hover:bg-[var(--accent)]"
              >
                Upload New
              </button>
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
                  onClick={() => setFilter('images')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'images' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Images
                </button>
                <button
                  onClick={() => setFilter('videos')}
                  className={`px-3 py-1 rounded-lg ${
                    filter === 'videos' 
                      ? 'bg-[var(--beige)] text-white' 
                      : 'hover:bg-[var(--beige)]/10'
                  }`}
                >
                  Videos
                </button>
              </div>
              <input
                type="text"
                placeholder="Search media..."
                className="px-3 py-2 border rounded-lg w-64"
              />
            </div>

            {view === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredAssets.map((asset) => (
                  <div 
                    key={asset.id} 
                    className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-video bg-gray-100">
                      {asset.type === 'image' ? (
                        <Image
                          src={asset.url}
                          alt={asset.name}
                          layout="fill"
                          objectFit="cover"
                          className="w-full h-full object-cover"
                          width={300}
                          height={169}
                        />
                      ) : (
                        <div className="relative w-full h-full">
                          <Image
                            src={asset.thumbnail || ''}
                            alt={asset.name}
                            layout="fill"
                            objectFit="cover"
                            className="w-full h-full object-cover"
                            width={300}
                            height={169}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-12 w-12 rounded-full bg-black/50 flex items-center justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="font-medium truncate">{asset.name}</h3>
                      <div className="flex justify-between text-sm text-[var(--muted)] mt-1">
                        <span>
                          {asset.type === 'image' ? asset.dimensions : asset.duration}
                        </span>
                        <span>{asset.size}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Type</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Size</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Dimensions/Duration</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Date Added</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredAssets.map((asset) => (
                      <tr key={asset.id}>
                        <td className="px-4 py-3">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gray-100 rounded overflow-hidden mr-3">
                              {asset.type === 'image' ? (
                                <Image
                                  src={asset.url}
                                  alt={asset.name}
                                  width={40}
                                  height={40}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="relative h-full w-full">
                                  <Image
                                    src={asset.thumbnail || ''}
                                    alt={asset.name}
                                    width={40}
                                    height={40}
                                    className="h-full w-full object-cover"
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                    </svg>
                                  </div>
                                </div>
                              )}
                            </div>
                            {asset.name}
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize">{asset.type}</td>
                        <td className="px-4 py-3">{asset.size}</td>
                        <td className="px-4 py-3">
                          {asset.type === 'image' ? asset.dimensions : asset.duration}
                        </td>
                        <td className="px-4 py-3">
                          {new Date(asset.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="p-1 rounded-lg hover:bg-[var(--beige)]/10">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                              </svg>
                            </button>
                            <button className="p-1 rounded-lg hover:bg-red-100 text-red-500">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {filteredAssets.length === 0 && (
              <div className="text-center py-12">
                <div className="h-20 w-20 mx-auto mb-4 text-[var(--muted)]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium">No media found</h3>
                <p className="text-[var(--muted)] mt-1">
                  Upload some media assets to get started
                </p>
                <button className="mt-4 px-4 py-2 bg-[var(--beige)] text-white rounded-lg hover:bg-[var(--accent)]">
                  Upload Media
                </button>
              </div>
            )}
          </div>
        </AnimatedCard>
      </div>
    </FadeIn>
  );
}
