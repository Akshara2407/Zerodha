
import React, { useState, useEffect } from "react";
import api from "../api";
import { VerticalGraph } from "./VerticalGraph";

//import { holdings } from "../data/data";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

 useEffect(() => {
  api.get("/allHoldings")
    .then((res) => {
      console.log("Holdings returned by API:", res.data);
      setAllHoldings(res.data);
    })
   .catch((error) => {
  console.log("Error fetching holdings:", error.response?.data);
  setError(true);
})
    .finally(() => {
      setLoading(false);
    });
}, []);

  const labels = allHoldings.map((stock) => stock.name);

 
const data = {
  labels,
  datasets: [
    {
      label: "Profit / Loss",
      data: allHoldings.map(
        (stock) => (stock.price - stock.avg) * stock.qty
      ),
      backgroundColor: allHoldings.map((stock) => {
        const profitLoss = (stock.price - stock.avg) * stock.qty;

        return profitLoss >= 0
          ? "rgba(40, 167, 69, 0.6)"
          : "rgba(220, 53, 69, 0.6)";
      }),
      borderWidth: 1,
    },
  ],
};


  // Calculate portfolio summary
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const profitLossPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  const profitClass = profitLoss >= 0 ? "profit" : "loss";

  console.log("All Holdings:", allHoldings);
  console.log("Chart Data:", data);

    if (loading) {
    return <h3 className="title">Loading holdings...</h3>;
  }

  if (error) {
  return <h3 className="title">Unable to load holdings. Please try again.</h3>;
}

  if (allHoldings.length === 0) {
  return <h3 className="title">You don't have any holdings yet.</h3>;
}



  return (
    <>
    

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={profitClass}>
            {profitLoss.toFixed(2)} ({profitLossPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
