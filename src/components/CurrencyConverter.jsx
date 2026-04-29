import { useState, useMemo } from "react";

export function CurrencyConverter() {
    const [input, setInput] = useState("100");
    const [currencyIn, setCurrencyIn] = useState("DKK");
    const [currencyOut, setCurrencyOut] = useState("USD");

    const handleInput = (e) => {
        setInput(e.target.value);
    }

    const handleCurrencies = (e) => {
        if (e.target.name === "currencyIn")
            setCurrencyIn(e.target.value.toUpperCase());
        else
            setCurrencyOut(e.target.value.toUpperCase());
    }

    const mappings = {
        DKK: 1,
        USD: 6.5,
        EUR: 7.5,
        GBP: 10,
        JPY: 0.04,
    }

    // Use memoization/caching not for caching functions/values, but to sync states, as if we set the currencies and then immediately update the result, React hasn't yet rerendered and will result will be wrong. This is derived state.
    const baseAmount = useMemo(() => {
        const amount = Number(input);
        return amount/mappings[currencyIn];
    }, [input, currencyIn]);

    const result = (baseAmount / mappings[currencyOut]).toFixed(2);

    return (
        <div className="card">
        <h1>Currency Converter</h1>
        <p>Amount:</p>
        <input value={input} name="input" min="1" type="number" onChange={handleInput}/>
        <p>Currency in:</p>
        <select value={currencyIn} name="currencyIn" onChange={handleCurrencies}>
        {Object.keys(mappings).map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
        ))}
        </select>
        <p>Currency out:</p>
        <select value={currencyOut} name="currencyOut" onChange={handleCurrencies}>
        {Object.keys(mappings).map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
        ))}
        </select>
        <h2 id="result">{`Conversion: ${result} ${currencyOut}`}</h2>
        </div>
    );
}
