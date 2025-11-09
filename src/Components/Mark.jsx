import React from 'react';

const Mark = ({mark}) => {
    return (
        <div className='w-[95%] mx-auto pl-4 bg-white rounded-md mt-2'>
            <h6 className="p-2 font-['Exo_2'] text-sm">{mark.title}</h6>
        </div>
    );
};

export default Mark;