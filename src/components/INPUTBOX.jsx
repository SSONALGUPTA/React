import React,{useId} from 'react'

function INPUTBOX  ({
   label,
   amount,
   onAmtChange,
   onCurrChange,
   currencyOptions=[],
   selectCurr ='usd',
   amtDisable=false,
   currDisable=false,
   className="",
}) {

  const  amountInputId =useId()

  return (
    <div className={`bg-white p-2 rounded-lg  text-xl flex ${className}`}>
      <div className='w-1/2'>
        <label htmlFor={amountInputId} className='text-black mb-2 inline-block'>
            {label}
        </label>
         <input
            id={amountInputId}
             className='outline-blue-400 w-full bg-gray-50 py-1 text-black' 
              type="number" 
              placeholder='Amount'
              disabled={amtDisable}
              value={amount}
              onChange={(e)=>
                onAmtChange && onAmtChange(Number(e.target.value))
              }
         />
      </div>
      <div className='w-1/2 flex flex-wrap justify-end text-right'>
         <p className='text-black/40 mb-2 w-full'>
           Currency Type
         </p>
         <select 
         value={selectCurr}
         onChange={(e)=>onCurrChange && onCurrChange(e.target.value)}
         disabled={currDisable}
         className='rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none text-gray-700'
         >
            {currencyOptions.map((currency)=>(
              <option key={currency} value={currency}>
              {currency}
             </option>
            ))}
         </select>
      </div>
    </div>
  );
}

export default INPUTBOX
