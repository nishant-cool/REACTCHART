import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,    
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useNavigate } from "react-router-dom";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
// Module	       Purpose
// CategoryScale	X-axis labels ("Jan", "Feb")
// LinearScale	   Y-axis numbers (0–20 etc.)
// BarElement	   The bars themselves
// Tooltip          Hover popup
// Legend	       Chart legend ("Users Joined")

function Chart(){
 const data = useMemo(()=>({
  labels: ["Jan", "Feb", "Mar", "Apr"],
  datasets: [
    {
      label: "Users Joined",
      data: [12, 19, 8, 15],
      backgroundColor: "rgba(75, 192, 192, 0.6)",
    },
  ],
}),[]) 

const navigate =useNavigate()
    return(
        <div>
            <Bar data={data}></Bar>
            <button onClick={()=> navigate('/LineChart')}>Line Chart</button>

        </div>
    )
}
export default Chart