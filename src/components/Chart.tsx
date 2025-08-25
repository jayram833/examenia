import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

type ChartProps = {
    chartData: number[];
};

const colors: string[] = ["rgba(75, 192, 192, 1)",
    "rgba(255, 99, 132, 1)",
    "rgba(201, 203, 207, 1)"];

function Chart({ chartData }: ChartProps) {
    const data = {
        labels: ["Correct", "Incorrect", "Unattempted"],
        datasets: [
            {
                data: chartData,
                backgroundColor: colors,
                hoverOffset: 4,
                borderColor: colors,
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom" as const,
            },
        },
    };

    return (
        <div className="w-full max-w-md mx-auto bg-neutral-900 dark:bg-neutral-900 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-center mb-4">
                Quiz Results
            </h2>

            <div className="flex items-center justify-center">
                <Doughnut data={data} options={options} />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                    <span className="block font-bold text-green-500">Correct</span>
                    <span>{chartData[0]}</span>
                </div>
                <div>
                    <span className="block font-bold text-red-500">Incorrect</span>
                    <span>{chartData[1]}</span>
                </div>
                <div>
                    <span className="block font-bold text-gray-400">Unattempted</span>
                    <span>{chartData[2]}</span>
                </div>
            </div>
        </div>
    );
}

export default Chart;
