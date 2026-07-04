// Khai báo biến toàn cục
var modal, span, buttonClose, parameters = {}, nameReportPath, listModalWorking = [], currentModal, loadingIndicator;

// Đảm bảo hàm này được gọi sau khi DOM đã tải xong
function ensureInitialized() {
  if (!modal) {
    initializeReport();
  }
}

// Hàm khởi tạo khi DOM đã sẵn sàng
function initializeReport() {
  modal = document.getElementById("myModal");
  if (!modal) {
    console.error("Modal element not found");
    return;
  }
  modal.style.display = "none";

  span = document.getElementsByClassName("close")[0];
  buttonClose = document.getElementById("closeModalBtn");
  loadingIndicator = document.getElementById("loadingIndicator");

  if (!span || !buttonClose || !loadingIndicator) {
    console.error("Modal elements not found");
    return;
  }

  currentModal = {
    nameReportPath: "",
    parameters: {},
    stringParam: ""
  };

  // Gắn sự kiện đóng modal
  span.onclick = closeModalHandler;
  buttonClose.onclick = closeModalHandler;
}

function closeModalHandler() {
  // Loại bỏ modal đang hiển thị hiện tại khỏi ngăn xếp
  listModalWorking.pop();

  // Kiểm tra xem còn modal nào trong ngăn xếp không
  if (listModalWorking.length > 0) {
    // Lấy modal gần nhất từ ngăn xếp
    currentModal = { ...listModalWorking[listModalWorking.length - 1] };

    // Đặt lại thông tin cho lần in và tải xuống tiếp theo
    nameReportPath = currentModal.nameReportPath;
    parameters = { ...currentModal.parameters };

    // Không gọi lại openModal mà chỉ hiển thị lại modal
    // vì resultReport vẫn chứa nội dung HTML của modal trước
    modal.style.display = "block";
  } else {
    // Không còn modal nào, đóng hoàn toàn
    modal.style.display = "none";
    currentModal = {
      nameReportPath: "",
      parameters: {},
      stringParam: ""
    };
    nameReportPath = "";
    parameters = {};
  }
}

function openModal(reportName, reportParameters) {
  // Đảm bảo DOM đã khởi tạo
  ensureInitialized();

  if (!modal || !document.getElementById("resultReport")) {
    console.error("Required elements not found. Make sure they are loaded.");
    return;
  }

  nameReportPath = reportName;
  parameters = {}
  let isMuliParam = reportParameters.includes(';');
  if (isMuliParam) {
    let params = reportParameters.trim().split(';');

    params.forEach(element => {
      let key = element.trim().split(':')[0].trim();
      let value = element.trim().split(':')[1].trim();
      parameters[key] = value;
    });
  } else {
    let params = reportParameters.trim().split(':');

    let key = params[0].trim();
    let value = params[1].trim();
    parameters[key] = value;
  }

  // Tạo một modal mới
  const newModal = {
    nameReportPath: reportName,
    parameters: { ...parameters },
    stringParam: reportParameters
  };

  // Cập nhật currentModal và thêm vào ngăn xếp
  currentModal = newModal;

  // Chỉ thêm vào ngăn xếp nếu đây là modal mới
  if (listModalWorking.length === 0 ||
    listModalWorking[listModalWorking.length - 1].nameReportPath !== reportName) {
    listModalWorking.push({ ...newModal });
  }

  var resultReport = document.getElementById("resultReport");
  // Đảm bảo modal hiển thị
  modal.style.display = "block";
  // Hiển thị loading indicator
  if (loadingIndicator) {
    loadingIndicator.style.display = "flex";
    resultReport.style.display = "none";
  }
  
  var url = "http://118.70.151.182:1223/api/services/app/Report/PrintReportHtml";
  var data = {
    reportPath: "/NAWASCO.ERP.Report/" + nameReportPath.replace('(', ''),
    format: "MHTML",
    page: 0,
    parameters: parameters
  };

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(data => {
      resultReport.innerHTML = data.result;
      // Ẩn loading indicator và hiển thị nội dung
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        resultReport.style.display = "block";
      }
      // Sử dụng biến modal đã được khởi tạo thay vì tìm theo ID không tồn tại
      modal.style.display = "block";

      // Gắn sự kiện cho các liên kết báo cáo trong nội dung mới
      setTimeout(() => {
        attachReportLinkHandlers();
      }, 100);
    })
    .catch((error) => {
      console.error('Error:', error);
      // Ẩn loading indicator khi có lỗi
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        resultReport.style.display = "block";
      }
    });
}

function toPrint() {
  // Đảm bảo DOM đã khởi tạo
  ensureInitialized();

  // Lấy modal hiện tại từ danh sách đang làm việc
  const modalToPrint = listModalWorking.length > 0 ?
    { ...listModalWorking[listModalWorking.length - 1] } : { ...currentModal };

  // Đảm bảo các tham số của modal là hợp lệ
  if (!modalToPrint.nameReportPath || modalToPrint.nameReportPath === "") {
    console.error("Invalid report path for printing");
    return;
  }

  var url = "http://118.70.151.182:1223/api/services/app/Report/PrintReportHtml";
  var data = {
    reportPath: "/NAWASCO.ERP.Report/" + modalToPrint.nameReportPath.replace('(', ''),
    format: "MHTML",
    page: 0,
    parameters: modalToPrint.parameters
  }

  // Hiển thị loading indicator
  if (loadingIndicator) {
    loadingIndicator.style.display = "flex";
    document.getElementById("resultReport").style.display = "none";
  }

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(response => {
      return response.json();
    })
    .then(data => {
      var html = data.result;

      // Ẩn loading indicator
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        document.getElementById("resultReport").style.display = "block";
      }

      // Tạo một cửa sổ in mới với tên duy nhất mỗi lần để tránh tích lũy nội dung
      const uniqueWindowName = 'printWin_' + Date.now();
      const w = window.open('', uniqueWindowName);

      // Xóa nội dung cũ nếu có, đảm bảo cửa sổ trống
      w.document.open();
      w.document.write('<html><head><title>Print</title>');

      // Thêm style để đảm bảo in đẹp
      w.document.write('<style>body { margin: 0; } @media print { body { font-family: Arial; } }</style>');
      w.document.write('</head><body>');

      // Thêm nội dung cần in
      w.document.write(html);

      // Đóng document trước khi in
      w.document.write('</body></html>');
      w.document.close();

      // In và đóng cửa sổ
      w.focus();
      setTimeout(() => {
        w.print();
        w.close();
      }, 250);
    })
    .catch((error) => {
      console.error('Error in print function:', error);
      // Ẩn loading indicator khi có lỗi
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        document.getElementById("resultReport").style.display = "block";
      }
    });
}

async function downLoad() {
  // Đảm bảo DOM đã khởi tạo
  ensureInitialized();

  // Lấy modal hiện tại từ danh sách đang làm việc (tương tự như hàm toPrint)
  const modalToDownload = listModalWorking.length > 0 ?
    listModalWorking[listModalWorking.length - 1] : currentModal;

  let bodyDownload = {
    reportPath: "/NAWASCO.ERP.Report/" + modalToDownload.nameReportPath.replace('(', ''),
    format: "XLMS",
    // format: "MHTML",
    page: 0,
    parameters: modalToDownload.parameters
  }

  const options = {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(bodyDownload)
  };

  // Hiển thị loading indicator
  if (loadingIndicator) {
    loadingIndicator.style.display = "flex";
    document.getElementById("resultReport").style.display = "none";
  }

  fetch('http://118.70.151.182:1223/api/services/app/Report/ExportReport', options)
    .then(response => response.blob())
    .then(myBlob => {
      // Ẩn loading indicator
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        document.getElementById("resultReport").style.display = "block";
      }
      const fileName = modalToDownload.nameReportPath + Date.now() + '.xlsx';
      fileDownload(myBlob, fileName);
    })
    .catch(err => {
      console.error(err);
      // Ẩn loading indicator khi có lỗi
      if (loadingIndicator) {
        loadingIndicator.style.display = "none";
        document.getElementById("resultReport").style.display = "block";
      }
    });
}

// Attach event handlers to report links
export function attachReportLinkHandlers() {
  // Đảm bảo các biến đã được khởi tạo
  ensureInitialized();

  // Mở rộng selector để bắt các link trong HTML động với nhiều pattern khác nhau
  const reportLinks = document.querySelectorAll('.a53a, a[href*="openModal"], a[href*="javascript:openModal"], a[href*="javascript:void(openModal"], a[onclick*="openModal"]');
  reportLinks.forEach(link => {
    // Xóa các event click cũ trước khi thêm mới để tránh trùng lặp
    const oldClickHandler = link.onclick;
    link.onclick = null;

    // Thêm event click mới
    link.addEventListener('click', function (event) {
      event.preventDefault(); // Ngăn hành vi mặc định của link
      const reportName = this.dataset.reportName;
      const reportParameters = this.dataset.reportParameters;
      if (reportName && reportParameters) {
        openModal(reportName, reportParameters);
      } else if (oldClickHandler) {
        // Nếu không có data attributes nhưng có onclick handler cũ, gọi nó
        oldClickHandler.call(this, event);
      }
    });

    // Thay đổi href và thêm data attributes cho các link có dạng javascript:openModal(...) hoặc javascript:void(openModal(...))
    const href = link.getAttribute("href");
    if (href && href.includes("openModal")) {
      // Xử lý đặc biệt cho trường hợp javascript:void(openModal(...))
      if (href.includes("javascript:void(openModal")) {
        // Dùng regex cụ thể cho pattern này
        const voidMatch = href.match(/void\s*\(\s*openModal\s*\(\s*([^)]+)\s*\)\s*\)/);
        if (voidMatch && voidMatch[1]) {
          try {
            const params = voidMatch[1].split(',')
              .map(param => param.trim().replace(/^['"]|['"]$/g, ''));

            if (params.length >= 2) {
              const reportName = params[0];
              const reportParams = params[1];

              // Cập nhật href và dataset
              link.href = "javascript:void(0)";
              link.dataset.reportName = reportName;
              link.dataset.reportParameters = reportParams;

              // Ghi đè onclick để chặn hành vi mặc định và mở modal mới
              link.onclick = function (event) {
                event.preventDefault();
                event.stopPropagation();
                openModal(reportName, reportParams);
                return false;
              };
            }
          } catch (error) {
            console.error("Error parsing void(openModal) URL:", error);
          }

          // Đã xử lý đặc biệt, không cần tiếp tục xử lý regex thông thường
          return;
        }
      }
      try {
        // Tìm nội dung trong ngoặc đơn của openModal(...), xử lý cả trường hợp javascript:void(openModal(...))
        const match = href.match(/openModal\s*\(\s*([^)]+)\s*\)/);

        if (match && match[1]) {
          // Tách các tham số và xử lý dấu ngoặc kép và ngoặc đơn
          const params = match[1].split(',')
            .map(param => param.trim().replace(/^['"]|['"]$/g, ''));

          if (params.length >= 2) {
            const reportName = params[0];
            const reportParams = params[1];

            // Cập nhật href và dataset
            link.href = "javascript:void(0)";
            link.dataset.reportName = reportName;
            link.dataset.reportParameters = reportParams;
          }
        }
      } catch (error) {
        console.error("Error parsing openModal URL:", error);
      }
    }

    // Kiểm tra thuộc tính onclick cho các trường hợp khác
    const onclickAttr = link.getAttribute("onclick");
    if (onclickAttr && onclickAttr.includes("openModal") && !link.dataset.reportName) {
      try {
        const match = onclickAttr.match(/openModal\s*\(\s*([^)]+)\s*\)/);

        if (match && match[1]) {
          const params = match[1].split(',')
            .map(param => param.trim().replace(/^['"]|['"]$/g, ''));

          if (params.length >= 2) {
            const reportName = params[0];
            const reportParams = params[1];

            link.href = "javascript:void(0)";
            link.dataset.reportName = reportName;
            link.dataset.reportParameters = reportParams;

            // Thay thế onclick handler để sử dụng hàm openModal của chúng ta
            link.onclick = function (event) {
              event.preventDefault();
              openModal(reportName, reportParams);
            };
          }
        }
      } catch (error) {
        console.error("Error parsing openModal in onclick:", error);
      }
    }
  });
}

function fileDownload(data, filename, mime, bom) {
  var blobData = (typeof bom !== 'undefined') ? [bom, data] : [data]
  var blob = new Blob(blobData, { type: mime || 'application/octet-stream' });
  if (typeof window.navigator.msSaveBlob !== 'undefined') {
    // IE workaround for "HTML7007: One or more blob URLs were
    // revoked by closing the blob for which they were created.
    // These URLs will no longer resolve as the data backing
    // the URL has been freed."
    window.navigator.msSaveBlob(blob, filename);
  }
  else {
    var blobURL = (window.URL && window.URL.createObjectURL) ? window.URL.createObjectURL(blob) : window.webkitURL.createObjectURL(blob);
    var tempLink = document.createElement('a');
    tempLink.style.display = 'none';
    tempLink.href = blobURL;
    tempLink.setAttribute('download', filename);

    // Safari thinks _blank anchor are pop ups. We only want to set _blank
    // target if the browser does not support the HTML5 download attribute.
    // This allows you to download files in desktop safari if pop up blocking
    // is enabled.
    if (typeof tempLink.download === 'undefined') {
      tempLink.setAttribute('target', '_blank');
    }

    document.body.appendChild(tempLink);
    tempLink.click();

    // Fixes "webkit blob resource error 1"
    setTimeout(function () {
      document.body.removeChild(tempLink);
      window.URL.revokeObjectURL(blobURL);
    }, 0)
  }
}

// Tạo đối tượng report trên window để các hàm có thể được gọi từ HTML
window.report = {
  openModal,
  toPrint,
  downLoad
};

// Khởi tạo khi DOM đã sẵn sàng
document.addEventListener('DOMContentLoaded', initializeReport);

// Export các hàm cần thiết cho việc sử dụng trong các module
export { openModal, toPrint, downLoad };
