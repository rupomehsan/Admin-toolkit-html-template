// Ecommerce Dashboard - Chart Initialization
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

    // Initialize all ecommerce charts
    initSalesReportChart();
    initOrderStatusChart();
    initProfitChart();
    initRevenueChart();
    initShippingStatusChart();
  }

  // Sales Report Chart (Area Chart)
  function initSalesReportChart() {
    const chartElement = document.querySelector('#sales-report-chart');
    if (!chartElement) return;

    const options = {
      series: [{
        name: 'Sales',
        data: [31, 40, 28, 51, 42, 109, 100, 120, 105, 95, 110, 130]
      }, {
        name: 'Profit',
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
      yaxis: {
        labels: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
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
    const salesCheckbox = document.querySelector('#sales');
    const profitCheckbox = document.querySelector('#profit');
    
    if (salesCheckbox) {
      salesCheckbox.addEventListener('change', function() {
        chart.toggleSeries('Sales');
      });
    }
    
    if (profitCheckbox) {
      profitCheckbox.addEventListener('change', function() {
        chart.toggleSeries('Profit');
      });
    }
  }

  // Order Status Chart (Donut Chart)
  function initOrderStatusChart() {
    const chartElement = document.querySelector('#order-status-chart');
    if (!chartElement) return;

    const options = {
      series: [44, 55, 13, 33],
      chart: {
        type: 'donut',
        height: 280
      },
      labels: ['Delivered', 'Processing', 'Cancelled', 'Pending'],
      colors: ['#10B981', '#6366F1', '#EF4444', '#F59E0B'],
      dataLabels: {
        enabled: false
      },
      legend: {
        position: 'bottom',
        horizontalAlign: 'center'
      },
      plotOptions: {
        pie: {
          donut: {
            size: '70%'
          }
        }
      }
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

  // Profit Chart (Bar Chart)
  function initProfitChart() {
    const chartElement = document.querySelector('#profit-chart');
    if (!chartElement) return;

    const options = {
      series: [{
        name: 'Profit',
        data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 69, 72, 75]
      }],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: {
          show: false
        }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          borderRadius: 4
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
      },
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      },
      yaxis: {
        labels: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
      },
      fill: {
        opacity: 1,
        colors: ['#6366F1']
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
      }
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

  // Revenue Chart (Line Chart)
  function initRevenueChart() {
    const chartElement = document.querySelector('#revenue-chart');
    if (!chartElement) return;

    const options = {
      series: [{
        name: 'Revenue',
        data: [10, 41, 35, 51, 49, 62, 69, 91, 148, 120, 135, 150]
      }],
      chart: {
        height: 280,
        type: 'line',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 3
      },
      colors: ['#10B981'],
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      },
      yaxis: {
        labels: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return '$' + val + 'k';
          }
        }
      }
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

  // Shipping Status Chart (Radial Bar)
  function initShippingStatusChart() {
    const chartElement = document.querySelector('#shipping-status-chart');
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
              label: 'Completed',
              formatter: function (w) {
                return '76%';
              }
            }
          }
        }
      },
      fill: {
        colors: ['#10B981']
      },
      stroke: {
        lineCap: 'round'
      },
      labels: ['Shipped']
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
  }

})();
