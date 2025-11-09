import React from 'react';
import { IoBookmarkOutline } from "react-icons/io5";

const Singledata = ({data, handleClickBookmark,bookmark,handleClickReading}) => {
    const isBookmarked = bookmark.some(item => item.id === data.id);
    return (
        <div>
            <div className="card bg-base-100 w-86 shadow-sm mt-2">
                <figure>
                    <img
                    src={data.cover}
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title font-['Exo_2'] font-bold text-2xl">{data.title}</h2>
                    <div className='flex justify-between mt-2'>
                        <div className='flex justify-evenly gap-3'>
                            <div className="avatar">
                                <div className="w-10 h-10 rounded-full">
                                    <img src={data.author_img} />
                                </div>
                            
                            </div>
                            <div>
                                <h2 className="font-['Exo_2'] font-bold">{data.author}</h2>
                                <p className="font-['Exo_2'] font-semibold text-[#11111160]">{data.posted_date}</p>
                            </div>
                        </div>

                        <div className='flex items-center gap-2 mb-2'>
                            <p className="font-['Exo_2'] text-sm font-semibold text-[#11111160]">{data.reading_time}</p>
                            <button className={`p-2 rounded ${isBookmarked ? "bg-red-500 text-white" : ""}`} onClick={()=>handleClickBookmark(data)}><IoBookmarkOutline /></button>
                        </div>
                    </div>
                    <div className='flex justify-start gap-2'>
                        {data.hashtags.map((hashtag,index) => <span key={index}>{hashtag}</span>)}
                    </div>
                    <div>
                        <button onClick={()=>handleClickReading(data)} className="btn bg-[#47698F] text-white border-[#35567b]"><svg aria-label="VK logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2240 2240"><g fill="white"><path d="M2077 904q23 64-150 294-24 32-65 85-78 100-90 131-17 41 14 81 17 21 81 82h1l1 1 1 1 2 2q141 131 191 221 3 5 6.5 12.5t7 26.5-.5 34-25 27.5-59 12.5l-256 4q-24 5-56-5t-52-22l-20-12q-30-21-70-64t-68.5-77.5-61-58-56.5-15.5q-3 1-8 3.5t-17 14.5-21.5 29.5-17 52-6.5 77.5q0 15-3.5 27.5t-7.5 18.5l-4 5q-18 19-53 22h-115q-71 4-146-16.5t-131.5-53-103-66T648 1722l-25-24q-10-10-27.5-30t-71.5-91-106-151-122.5-211T165 943q-6-16-6-27t3-16l4-6q15-19 57-19l274-2q12 2 23 6.5t16 8.5l5 3q16 11 24 32 20 50 46 103.5t41 81.5l16 29q29 60 56 104t48.5 68.5T814 1348t34 14 27-5q2-1 5-5t12-22 13.5-47 9.5-81 0-125q-2-40-9-73t-14-46l-6-12q-25-34-85-43-13-2 5-24 17-19 38-30 53-26 239-24 82 1 135 13 20 5 33.5 13.5t20.5 24 10.5 32 3.5 45.5-1 55-2.5 70.5-1.5 82.5q0 11-1 42t-.5 48 3.5 40.5 11.5 39 22.5 24.5q8 2 17 4t26-11 38-34.5 52-67 68-107.5q60-104 107-225 4-10 10-17.5t11-10.5l4-3 5-2.5 13-3 20-.5 288-2q39-5 64 2.5t31 16.5z"></path></g></svg>Mark as read</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Singledata;