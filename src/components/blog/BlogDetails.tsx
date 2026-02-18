'use client';

import React from 'react';
import { useFetchBlogDetails } from '@/services/blogService';
import Button from '../ui/common/input/Button';
import { AiFillLike } from 'react-icons/ai';
import Link from 'next/link';
import { FaShare } from 'react-icons/fa6';
import { Blog } from '@/types/blog';
import { dateFormat } from '@/utils';

export default function BlogDetails({ slug }: { slug: string }) {
  const { data, isLoading, error } = useFetchBlogDetails(slug);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading blog details.</p>;
  if (!data) return <p>No blog found.</p>;


  const handleShare = (e: React.MouseEvent, link?: string) => {
    e.preventDefault();

    // Get the URL to share (current page URL or provided link)
    const urlToShare = link || (typeof window !== 'undefined' ? window.location.href : '');


    // Create WhatsApp share URL
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(urlToShare)}`;

    // For mobile devices - try Web Share API first
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: 'Check this out',
        text: 'Thought you might like this:',
        url: urlToShare,
      }).catch(() => {
        // Fallback to WhatsApp URL if Web Share fails
        window.open(whatsappUrl, '_blank');
      });
    } else {
      // For desktop browsers - direct WhatsApp link
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className=" mx-auto p-4">
      {data.image && (
        <div className="mb-4">
          <img
            src={data.image}
            alt={data.name}
            className="w-full max-h-96 object-cover rounded"
          />
        </div>
      )}
      <div className='flex items-center justify-between'>

        <p className="text-sm text-white/70 mb-2">
          Published on {dateFormat(data.date)}
        </p>
        <div className="flex justify-start space-x-3 text-slate-300 text-sm mb-2">
          <span className="flex items-center">

            <AiFillLike className="cursor-pointer mr-2" />
            Like
          </span>
          <Link
            href="#"
            onClick={(e) => handleShare(e, data?.link && data?.link)}
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className="flex items-center"
          >
            <FaShare className="cursor-pointer mr-2" />
            Share
          </Link>
        </div>
      </div>
      <h1 className="text-3xl font-bold mb-4 text-white">{data.name}</h1>


      <p className="mb-4 text-white">{data.description}</p>
      {/* <a
        href={data.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        Read more
      </a> */}
      <div className='text-center'>

        {/* <Button text="" disableStyle className="loadmorebtn loadmore relative"  >
          <span className="circle" aria-hidden="true">
            <span className="icon arrow"></span>
          </span>
          <span className="button-text">Read More</span>
        </Button> */}
      </div>
    </div>
  );
}
