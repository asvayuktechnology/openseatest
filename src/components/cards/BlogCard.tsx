"use client";
import React, { useEffect, useState } from "react";
import { GoShareAndroid } from "react-icons/go";
import { FaDownload, FaRegHeart } from "react-icons/fa";
import { useFetchBlogList, BlogParams } from "@/services/blogService";
import { Blog } from "@/types/blog";
import { BlogPostModal } from "../ui/common/Modal";
import Loader from "../ui/common/Loader";
import Link from "next/link";
import { dateFormat, dateTimeFormat } from "@/utils";
import Button from "../ui/common/input/Button";
import { AiFillLike } from "react-icons/ai";
import { FaShare } from "react-icons/fa6";
import { extractYouTubeId, getYouTubeThumbnailUrl  } from "@/utils";
const SingleBlockCard = (props: Blog) => {
  const [openModal, setOpenModal] = useState(false); // Fix: initially false
  const [image, setImage] = useState(props?.image);
  const handleDownload = async () => {
    try {
      if (props?.video) {
        const response = await fetch(props?.video, {
          mode: "cors",
        });
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "video.mp4";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (err) {
      window.open(props?.video, "_blank");
    }
  };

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
    <div className="rounded-md  h-full overflow-hidden flex flex-col md:border-b-0 border-b-8 border-[#193183] px-3">
      <h5 className="text-md font-semibold text-slate-200 mb-2 min-h-[48px] line-clamp-2">
        {props?.name}
      </h5>
      {props?.video && (
        <video
          className="w-full h-[175px] object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={props?.video} type="video/mp4" />
          <source src={props?.video} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      )}

      {props?.type === 'news' ? (
                    <Link href={`/news/${props?.slug}`} target="_blank"  rel="noopener noreferrer">
        <img
          className="text-white bg-black h-[175px] object-cover object-top w-full"
          src={image}
          onError={() => setImage("/images/broken_image.png")}
          alt="Blog"
        />
      </Link>
      ):
      (<> 
      
            <Link href={props?.link ?? "#"} target="_blank"  rel="noopener noreferrer">
        <img
          className="text-white bg-black h-[175px] object-cover object-top w-full"
          src={image}
          onError={() => setImage("/images/broken_image.png")}
          alt="Blog"
        />
      </Link>
      </>

      )

      }


      {props?.description && (<p className="text-slate-200 text-sm mt-3 text-wrap whitespace-pre-wrap break-words">
        {props?.description}

        {/* <span className="cursor-pointer text-amber-300" onClick={() => setOpenModal(true)}>Read more..</span> */}
      </p>)}
      <div className="py-3 px-1 flex items-start justify-between flex-1">
        <div className="flex justify-between items-center text-[13px] text-slate-300 ">
          <div onClick={() => setOpenModal(true)} className="cursor-pointer">
            {dateFormat(props?.date)}
          </div>
        </div>
        <div className="flex justify-start space-x-3 text-slate-300 text-sm mb-2">
          <span className="flex items-center">

            <AiFillLike className="cursor-pointer mr-2" />
            Like
          </span>
          <Link
            href="#"
            onClick={(e) => handleShare(e, props?.link && props?.link)}
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className="flex items-center"
          >
            <FaShare className="cursor-pointer mr-2" />
            Share
          </Link>
        </div>
      </div>
      {props?.video && (
        <span
          onClick={handleDownload}
          className="inline-flex items-center text-amber-300 hover:text-amber-200 text-sm font-medium cursor-pointer"
        >
          <FaDownload className="mr-1.5" /> Download video
        </span>
      )}

      <BlogPostModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        message={props?.description}
      />
    </div>
  );
};

const BlogCard = ({ type }: { type?: string }) => {
  const defaultLimit = 10;
  const [params, setParams] = useState<BlogParams>({
    type: type ?? 'blog',
    page: 1,
    limit: defaultLimit
  })
  type = type ?? "blog";
  const { data, isLoading, refetch } = useFetchBlogList(params);
  const handdeLoadMore = (limit: number) => setParams(curr => ({ ...curr, limit }))
  useEffect(() => {
    refetch();
  }, [params]);
  return (
    <>
      <div className="">
        <h1 className="text-[1.25rem] capitalize text-white pt-6 px-3">{type}</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 py-5 ">
          {isLoading ? (
            <Loader />
          ) : (
            data?.data?.map((blog, key) => <SingleBlockCard {...blog} key={key} />)
          )}
        </div>
        <div className="text-center">

          {data?.totalCount && data?.totalCount > params?.limit
            ?
            <Button text="" disableStyle className="loadmorebtn loadmore relative" onClick={() => handdeLoadMore(params.limit + defaultLimit)} >
              <span className="circle" aria-hidden="true">
                <span className="icon arrow"></span>
              </span>
              <span className="button-text">Load More</span>
            </Button> : null}
        </div>
      </div>
    </>
  );
};

export default BlogCard;
