import { useFrequencyContext } from "../Context/Context";

import {Chart as ChartJS,LineElement,PointElement,LinearScale,CategoryScale,Tooltip,Legend,} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(LineElement,PointElement,LinearScale,CategoryScale,Tooltip,Legend);

function Chart() {
  const [val,setVal] = useFrequencyContext();

  const chartData = {
    labels: val.data.map((ele, index) => val.second-val.data.length+index+1),
    datasets: [
      {
        label: "Frequency",
        data: val.data,
        borderColor: "#0d6efd",
        backgroundColor: "#0d6efd",
        tension: 0.3,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        min: val.min,
        max: val.max,
        ticks: {
          stepSize: 1,
        },
        title: {
          display: true,
          text: "Frequency (10–20)",
        },
      },
      x: {
        title: {
          display: true,
          text: "Time (seconds)",
        },
      },
    },
  };

  return (
    <div className="w-75 m-auto ">
      <Line data={chartData} options={options} />
    </div>
  );
}

export default Chart;
