Chart.js Modules Required for Each Chart Type
Bar Chart
• CategoryScale – X-axis labels
• LinearScale – Y-axis values
• BarElement – Draws the bars
• Tooltip – Hover information
• Legend – Dataset labels
• Registration: ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip,
Legend);
Line Chart
• CategoryScale – X-axis labels
• LinearScale – Y-axis values
• PointElement – Dots on the line
• LineElement – The line itself
• Tooltip – Hover information
• Legend – Dataset labels
• Registration: ChartJS.register(CategoryScale, LinearScale, PointElement,
LineElement, Tooltip, Legend);
Pie Chart
• ArcElement – The pie slices
• Tooltip – Hover information
• Legend – Dataset labels
• Registration: ChartJS.register(ArcElement, Tooltip, Legend);
Doughnut Chart
• ArcElement – Doughnut slices
• Tooltip – Hover information
• Legend – Dataset labels
• Registration: ChartJS.register(ArcElement, Tooltip, Legend);
Radar Chart
• RadialLinearScale – Circular axis
• PointElement – Data points
• LineElement – Connecting lines
• Tooltip – Hover information
• Legend – Dataset labels
• Registration: ChartJS.register(RadialLinearScale, PointElement, LineElement, Tooltip,
Legend);