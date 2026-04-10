window.waferLineChart = null;

window.renderWaferLineChart = (summary) => {
    const ctx = document.getElementById("waferLineChart");

    if (!ctx) return;

    // Destroy previous chart safely
    if (window.waferLineChart && typeof window.waferLineChart.destroy === "function") {
        window.waferLineChart.destroy();
    }

    window.waferLineChart = new Chart(ctx, {
        type: "line", // ✅ changed from "bar"
        data: {
            labels: ["Views", "Devices", "Likes"],
            datasets: [{
                label: "Wafer Stats",
                data: [
                    summary.totalViews,
                    summary.uniqueDevices,
                    summary.totalLikes
                ],
                fill: false,              // no area fill (clean line)
                tension: 0.4,             // smooth curve
                borderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
};

