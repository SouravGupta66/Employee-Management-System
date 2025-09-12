import React, { useEffect, useState } from "react";

const AllTask = ({summary}) => {


  return (
    <div className=" bg-[#1C1C1C] p-5 rounded mt-5 space-y-2 h-50">
      <div className="bg-red-400 py-2 px-4 flex justify-between rounded"> 
        <h2 className="w-1/5 font-semibold">Employee Name</h2>
        <h3 className="w-1/5 font-semibold">New Task</h3>
        <h5 className="w-1/5 font-semibold">Active Task</h5>
        <h5 className="w-1/5 font-semibold">Completed</h5>
        <h5 className="w-1/5 font-semibold">Failed</h5>
      </div>

      <div className="overflow-auto h-30">
        {summary.map((user, idx) => (
          <div key={idx} className="border-[1px] py-2 px-4 flex justify-between rounded"> 
            <h2 className="w-1/5">{user.username}</h2>
            <h3 className="w-1/5">{user.newTask}</h3>
            <h5 className="w-1/5">{user.active}</h5>
            <h5 className="w-1/5">{user.completed}</h5>
            <h5 className="w-1/5">{user.failed}</h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
