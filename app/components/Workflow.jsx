import React from 'react'
import workflow from '../data/workflow'
const Workflow = (wf) => {
  return (
    <div className='container flex flex-col justify-between gap-12 relative'>
      <div className="vertical-line h-[85%] absolute z-[-10] top-0 left-1/2 -translate-x-1/2"></div>
      {workflow.map(item => (
        <div key={item.id} className={`workflow-item ${item.id % 2 != 0 ? 'ml-auto flex-row-reverse' : 'mr-auto text-right'}`}>
          <div className="flex flex-col gap-4">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
          <div className="flex flex-row relative">
            <div className="circle w-14 h-14 aspect-square rounded-full bg-gradient flex items-center justify-center subheader">{item.id}</div>
            <div className={`vertical-line step-line ${item.id % 2 != 0 ? 'right-[-0rem] rotate-[-90deg]' : 'rotate-90'}`}></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Workflow
