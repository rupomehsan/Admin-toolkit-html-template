// Analytics Dashboard - Chart Initialization
// This must be placed at the end of body or after DOM is loaded

(function() {
  'use strict';

  // Wait for DOM and ApexCharts to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCharts);
  } else {
    initCharts();
  }

  function initCharts() {
    // Check if ApexCharts is available
    if (typeof ApexCharts === 'undefined') {
      console.warn('ApexCharts not loaded');
      return;
    }

    // Initialize Store Analytics Chart
    initStoreAnalyticsChart();
    
    // Initialize Active Users Chart
    initActiveUsersChart();
    
    // Initialize Sales Location Chart
    initSalesLocationChart();
  }

  // Store Analytics Chart (Line/Area Chart)
  function initStoreAnalyticsChart() {
    const chartElement = document.querySelector('#store-analytics-chart');
    if (!chartElement) return;

    const options = {
      series: [{
        name: 'Visitors',
        data: [31, 40, 28, 51, 42, 109, 100, 120, 105, 95, 110, 130]
      }, {
        name: 'Orders',
        data: [11, 32, 45, 32, 34, 52, 41, 62, 55, 45, 58, 72]
      }],
      chart: {
        height: 350,
        type: 'area',
        toolbar: {
          show: false
        }
      },
      colors: ['#6366F1', '#06B6D4'],
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      },
      tooltip: {
        x: {
          format: 'dd/MM/yy'
        },
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.3,
          stops: [0, 90, 100]
        }
      }
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();

    // Handle legend toggle
    const visitorCheckbox = document.querySelector('#visitors');
    const ordersCheckbox = document.querySelector('#orders');
    
    if (visitorCheckbox) {
      visitorCheckbox.addEventListener('change', function() {
        chart.toggleSeries('Visitors');
      });
    }
    
    if (ordersCheckbox) {
      ordersCheckbox.addEventListener('change', function() {
        chart.toggleSeries('Orders');
      });
    }
  }

  // Active Users Chart (Radial Bar Chart)
  function initActiveUsersChart() {
    const chartElement = document.querySelector('#active-users-chart');
    if (!chartElement) return;

    const options = {
      series: [76],
      chart: {
        height: 280,
        type: 'radialBar',
      },
      plotOptions: {
        radialBar: {
          hollow: {
            size: '70%',
          },
          dataLabels: {
            name: {
              show: true,
              fontSize: '14px',
              fontWeight: 500,
              offsetY: -10
            },
            value: {
              show: true,
              fontSize: '32px',
              fontWeight: 700,
              offsetY: 10,
              formatter: function (val) {
                return val + '%';
              }
            },
            total: {
              show: true,
              label: 'Active Users',
              formatter: function (w) {
                return '76%';
              }
            }
          }
        }
      },
      fill: {
        colors: ['#6366F1']
      },
      stroke: {
        lineCap: 'round'
      },
      labels: ['Active']
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

  // Sales Location Chart (Donut Chart)
  function initSalesLocationChart() {
    const chartElement = document.querySelector('#salesLocationChart');
    if (!chartElement) return;

    const options = {
      series: [50, 35, 22, 52],
      chart: {
        type: 'donut',
        height: 320
      },
      labels: ['United States', 'Australia', 'Brazil', 'Germany'],
      colors: ['#6366F1', '#10B981', '#06B6D4', '#F59E0B'],
      dataLabels: {
        enabled: false
      },
      legend: {
        show: false
      },
      plotOptions: {
        pie: {
          donut: {
            size: '75%'
          }
        }
      },
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            height: 280
          }
        }
      }]
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

})();
