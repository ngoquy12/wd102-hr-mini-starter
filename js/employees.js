// Dữ liệu mẫu và các hàm xử lý danh sách nhân viên của HR Mini.
// Session 01-03 viết phần dữ liệu và hàm. Session 06 viết thêm 3 hàm cuối tệp (đánh dấu TODO).
// Chạy thử bằng Node.js: node js/employees.js
/* exported formatDate, findEmployeeByCode, toEmployeesJson, parseEmployeesJson,
  DEPARTMENTS, STATUS_VALUES, filterEmployees, sortEmployees, summarizeByDepartment */

const CURRENT_YEAR = 2026;
const INSURANCE_RATE = 0.105;
const TAX_FREE_AMOUNT = 11000000;
const TAX_RATE = 0.1;
const BONUS_RATE = 0.1;
const vnd = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

const employees = [
  { code: 'NV001', name: 'Nguyễn Văn An', email: 'an.nguyen@example.com', department: 'Kỹ thuật', position: 'Lập trình viên', hiredAt: '2023-03-15', salary: 18000000, status: 'working' },
  { code: 'NV002', name: 'Trần Thị Bình', email: 'binh.tran@example.com', department: 'Nhân sự', position: 'Chuyên viên tuyển dụng', hiredAt: '2022-08-02', salary: 14000000, status: 'working' },
  { code: 'NV003', name: 'Lê Hoàng Cường', email: 'cuong.le@example.com', department: 'Kế toán', position: 'Kế toán viên', hiredAt: '2021-01-10', salary: 15500000, status: 'working' },
  { code: 'NV004', name: 'Phạm Thu Dung', email: 'dung.pham@example.com', department: 'Kỹ thuật', position: 'Kiểm thử viên', hiredAt: '2026-11-02', salary: 13000000, status: 'probation' },
  { code: 'NV005', name: 'Hoàng Minh Đức', email: 'duc.hoang@example.com', department: 'Kinh doanh', position: 'Trưởng nhóm', hiredAt: '2020-11-05', salary: 22000000, status: 'on_leave' },
];

const DEPARTMENTS = ['Kỹ thuật', 'Nhân sự', 'Kế toán', 'Kinh doanh'];
const STATUS_VALUES = ['working', 'probation', 'on_leave'];
const STATUS_LABELS = {
  working: 'Đang làm',
  probation: 'Thử việc',
  on_leave: 'Nghỉ phép',
};

// ----- Session 01-02: định dạng và tính toán cho một nhân viên -----

function formatMoney(amount) {
  return vnd.format(amount);
}

function formatDate(isoDate) {
  return `${isoDate.slice(8, 10)}/${isoDate.slice(5, 7)}/${isoDate.slice(0, 4)}`;
}

function getSeniority(hiredAt) {
  return CURRENT_YEAR - Number(hiredAt.slice(0, 4));
}

function getSeniorityLevel(years) {
  if (years >= 5) {
    return 'Lâu năm';
  }
  if (years >= 2) {
    return 'Ổn định';
  }
  return 'Mới';
}

function getStatusLabel(status) {
  return STATUS_LABELS[status] ?? 'Không xác định';
}

function calculateNetSalary(salary) {
  const insurance = Math.round(salary * INSURANCE_RATE);
  const taxableIncome = Math.max(salary - insurance - TAX_FREE_AMOUNT, 0);
  const tax = Math.round(taxableIncome * TAX_RATE);
  return salary - insurance - tax;
}

function calculateBonus(salary) {
  return salary * BONUS_RATE;
}

// ----- Session 03: xử lý danh sách, không làm đổi mảng gốc -----

function filterByDepartment(list, department) {
  return list.filter((employee) => employee.department === department);
}

function findEmployeeByCode(list, code) {
  return list.find((employee) => employee.code === code);
}

function countByStatus(list) {
  const counts = { working: 0, probation: 0, on_leave: 0 };
  list.forEach((employee) => {
    if (STATUS_VALUES.includes(employee.status)) {
      counts[employee.status] += 1;
    }
  });
  return counts;
}

function getTotalSalary(list) {
  return list.reduce((total, employee) => total + employee.salary, 0);
}

function sortBySalaryDesc(list) {
  return [...list].sort((first, second) => second.salary - first.salary);
}

function sortByName(list) {
  return [...list].sort((first, second) => first.name.localeCompare(second.name, 'vi'));
}

function toEmployeesJson(list) {
  return JSON.stringify(list);
}

function parseEmployeesJson(text) {
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    console.warn('Dữ liệu JSON không phải mảng.');
  } catch (error) {
    console.warn('JSON không hợp lệ:', error.message);
  }
  return [];
}

// ----- Session 06: lọc kết hợp, sắp xếp theo lựa chọn, thống kê theo phòng ban (bạn viết) -----

/**
 * Lọc danh sách theo cả 3 điều kiện cùng lúc. Điều kiện rỗng nghĩa là "Tất cả".
 * Tìm theo tên không phân biệt hoa thường, bỏ khoảng trắng hai đầu từ khoá.
 * @param {Array} list danh sách nhân viên
 * @param {{ keyword: string, department: string, status: string }} filters giá trị đang chọn trên thanh lọc
 * @returns {Array} mảng mới, giữ thứ tự của list, không đổi list
 */
function filterEmployees(list, filters) {
  // TODO 3.2
}

/**
 * Sắp xếp theo giá trị của ô Sắp xếp. Dùng lại sortBySalaryDesc và sortByName ở trên.
 * @param {Array} list danh sách đã lọc
 * @param {string} sortKey 'default', 'salary-desc' hoặc 'name-asc'
 * @returns {Array} mảng mới; 'default' hoặc giá trị lạ thì giữ thứ tự của list
 */
function sortEmployees(list, sortKey) {
  // TODO 3.2
}

/**
 * Thống kê theo phòng ban: mỗi phòng trong DEPARTMENTS một phần tử, kể cả phòng chưa có ai.
 * @param {Array} list danh sách nhân viên
 * @returns {Array<{ department: string, count: number, totalSalary: number }>}
 */
function summarizeByDepartment(list) {
  // TODO 3.2
}

// Phần in thử: chạy bằng node thì in, mở trang trên trình duyệt thì không in.
if (typeof document === 'undefined') {
  let totalNetSalary = 0;
  for (const employee of employees) {
    const years = getSeniority(employee.hiredAt);
    const netSalary = calculateNetSalary(employee.salary);
    totalNetSalary += netSalary;
    console.log(`${employee.code} · ${employee.name} · ${years} năm (${getSeniorityLevel(years)}) · ${getStatusLabel(employee.status)} · ${formatMoney(netSalary)}`);
  }
  console.log(`Tổng thực nhận: ${formatMoney(totalNetSalary)}`);
  console.log(`Đang làm: ${countByStatus(employees).working}/${employees.length}`);
  console.log(`Thưởng NV001: ${formatMoney(calculateBonus(employees[0].salary))}`);
  console.log(`Tổng lương: ${formatMoney(getTotalSalary(employees))}`);
  console.log('Lương giảm dần:', sortBySalaryDesc(employees).map((employee) => employee.code));
  console.log('Họ tên A-Z:', sortByName(employees).map((employee) => employee.code));
  console.log('Thứ tự gốc:', employees.map((employee) => employee.code));
}
