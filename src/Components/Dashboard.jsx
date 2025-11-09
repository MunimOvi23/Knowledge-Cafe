import React, { use, useState } from 'react';
import Singledata from './Singledata';
import Mark from './Mark';

const Dashboard = ({gettingData}) => {
    const [bookmark, setBookmark] = useState([]);
    const [readingTime, setReadingTime] = useState(0);
    const [readitem, setReaditem] = useState([]);

    const handleClickBookmark = (data) =>{
        // console.log("Hello btn clicked")
        // console.log("btnclk", data);
        setBookmark(prev=>{
            if (prev.includes(data)){
                return prev.filter(d => d!==data);
            }else{
                return [...prev,data]
            }
        })
        
    }

    const handleClickReading = (data)=>{
        // console.log("Btn clicked",data);
        setBookmark(prev => prev.filter(r => r!==data))
        if(readitem.includes(data.id)) return;

        const newTime = parseInt(data.reading_time);
        // console.log(newTime);

        
        setReadingTime(prev => prev + newTime);
        setReaditem(prev =>[...prev, data.id])
    }
    // console.log(bookmark.length);

    const datas = use(gettingData)
    // console.log(datas.length)
    return (
        <div>
            <div className='flex w-10/12 mx-auto gap-2'>
                <div className='w-[70%]'>
                    <h2 className="mx-auto w-fit text-center font-['Exo_2'] font-bold text-2xl text-[#111111] mt-1 mb-2">Total Blog: {datas.length}</h2>
                    <div className='grid grid-cols-2 gap-1.5 justify-items-center'>
                        {datas.map(data => <Singledata key={data.id} data={data} handleClickBookmark={handleClickBookmark} bookmark={bookmark} handleClickReading={handleClickReading}></Singledata>)}
                    </div>

                </div>


                <div className='w-[30%]'>
                    <div className='h-[60px] mt-13 bg-[#6047EC10] border border-[#6047EC] rounded-md flex items-center justify-center'>
                        <h2 className="font-['Exo_2'] font-bold text-lg text-[#6047EC]">Spent time on read : {readingTime} min read</h2>
                    </div>

                    <div className='bg-[#6047EC10] mt-2.5 rounded-md pb-4'>
                        <h2 className="font-['Exo_2'] font-semibold text-base pt-4 pl-4 pb-2">Bookmarked Blogs : {bookmark.length}</h2>

                        <div className='w-[95%] mx-auto'>
                            {/* <h6 className="p-2 font-['Exo_2'] text-sm">Master Microsoft Power Platform and Become an In-Demand!</h6> */}
                            {bookmark.map(mark => <Mark key={mark.id} mark={mark}></Mark>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;