import React from 'react'

const Dropdown = ({currencies, currency, setCurrency}) => {
  return (
    <div>
        <select className='bg-white rounded-xl p-2' name="" id="" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {currencies.map((curr) => {
                return <option value={curr} key={curr}>{curr}</option>
            })}
        </select>
    </div>
  )
}

export default Dropdown