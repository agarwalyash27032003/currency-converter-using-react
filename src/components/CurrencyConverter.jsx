import React, { useEffect, useState } from 'react'
import Dropdown from './Dropdown';

const CurrencyConverter = () => {

  const [amount, setAmount] = useState(1);
  const [currencies, setCurrencies] = useState([]);
  const [converting, setConverting] = useState(false);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("INR")

  const convert = () =>{
    console.log(amount);
  };

  // Fetching the Currencies
  const fetchCurrencies = async () =>{
    try {
      const res = await fetch('https://api.frankfurter.app/currencies');
      const data = await res.json();
      setCurrencies(Object.keys(data));
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    fetchCurrencies();
  }, []);

  const convertCurrency = async () => {
    if (!amount) return;
    setConverting(true);
    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );
      const data = await res.json();

      setConvertedAmount(data.rates[toCurrency] + " " + toCurrency);
    } catch (error) {
      console.error("Error Fetching", error);
    } finally {
      setConverting(false);
    }
  };
  
  return (
    <div className='flex flex-col items-center justify-center'>
      <h1 className='mt-20 font-bold text-5xl'>Currency Converter</h1>
      <div className='max-w-xl flex flex-col mx-auto my-10 items-center justify-center bg-gray-200 rounded-xl p-8'>
      
        {/* Dropdown's */}
        <div className='flex flex-row justify-end gap-6 my-5'>
          <Dropdown currencies={currencies} currency={fromCurrency} setCurrency={setFromCurrency}/>
          <button>Convert</button>
          <Dropdown currencies={currencies} currency={toCurrency} setCurrency={setToCurrency}/>
        </div>
        
        {/* Form */}
        <div className='my-5'>
          <input className='border-3 border-red-400 rounded-lg p-3' type="number" placeholder='Enter the amount' onChange={(e) => {setAmount(e.target.value)}} required/>
        </div>

        {/* Button + display */}
        <div className='flex flex-col items-center justify-center my-2'>
          <button className='bg-violet-500 text-white py-2 px-5 rounded-xl hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 mt-2' onClick={convertCurrency}>Convert</button>
          {convertedAmount && (<p className='text-green-400 text-xl font-bold mt-3'>Converted Amount: {convertedAmount}</p>)}
        </div>
      
      </div>
    </div>
  )
}

export default CurrencyConverter