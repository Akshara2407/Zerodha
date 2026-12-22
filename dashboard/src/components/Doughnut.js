import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

import { Doughnut as DoughnutChart } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export function Doughnut({ data }) {
  return <DoughnutChart data={data} />;
}