window.waferChart = null;

window.renderWaferChart = (summary) => {
    const ctx = document.getElementById("waferChart");

    if (!ctx) return;

    // ✅ Destroy ONLY if it's a valid Chart instance
    if (window.waferChart && typeof window.waferChart.destroy === "function") {
        window.waferChart.destroy();
    }

    window.waferChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Views", "Devices", "Likes"],
            datasets: [{
                label: "Wafer Stats",
                data: [
                    summary.totalViews,
                    summary.uniqueDevices,
                    summary.totalLikes
                ]
            }]
        }
    });
};

