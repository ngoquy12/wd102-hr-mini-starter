/* global employees, formatMoney, formatDate, getStatusLabel, findEmployeeByCode */
// Phần trang của HR Mini: Session 04 (DOM, sự kiện, lưu trữ) và Session 05 (fetch, 4 trạng thái).
// Session 06: viết thân các hàm đánh dấu TODO ở cuối tệp và nối chúng vào trang. Khi dùng thêm hàm của
// employees.js (countByStatus, getTotalSalary, filterEmployees, sortEmployees, summarizeByDepartment...),
// thêm tên hàm đó vào dòng global ở đầu tệp.

const STORAGE_KEY = 'hr-mini.employees';
const DATA_URL = 'data/employees.json';
const NO_EMPLOYEE_MESSAGE = 'Chưa có nhân viên nào.';
const NO_MATCH_MESSAGE = 'Không có nhân viên phù hợp.';
const CODE_PATTERN = /^NV\d{3}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ----- Lưu trữ danh sách (Session 04) -----

function getSampleEmployees() {
  return employees.map((employee) => ({ ...employee }));
}

function loadEmployees() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (error) {
    console.warn('Dữ liệu lưu bị hỏng, dùng danh sách mẫu.', error.message);
  }
  return getSampleEmployees();
}

function saveEmployees(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// ----- Tải dữ liệu (Session 05) -----

async function fetchEmployees() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Không tải được danh sách nhân viên (mã ${response.status}).`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu nhận về không phải danh sách nhân viên.');
  }
  return data;
}

function showLoadStatus(message, isError) {
  const statusBox = document.querySelector('#load-status');
  const reloadButton = document.querySelector('#reload-button');
  statusBox.textContent = message;
  statusBox.hidden = message === '';
  statusBox.classList.toggle('is-error', isError);
  reloadButton.hidden = !isError;
}

function createCell(text) {
  const cell = document.createElement('td');
  cell.textContent = text;
  return cell;
}

function createMessageRow(message, columnCount) {
  const row = document.createElement('tr');
  const cell = createCell(message);
  cell.colSpan = columnCount;
  cell.classList.add('empty-cell');
  row.append(cell);
  return row;
}

// ----- Trang Nhân viên (Session 04-05) -----

let employeeList = [];

function renderEmployees(list) {
  const tableBody = document.querySelector('#employee-table tbody');
  tableBody.textContent = '';
  if (list.length === 0) {
    const message = employeeList.length === 0 ? NO_EMPLOYEE_MESSAGE : NO_MATCH_MESSAGE;
    tableBody.append(createMessageRow(message, 8));
    return;
  }
  list.forEach((employee) => {
    const row = document.createElement('tr');
    row.dataset.code = employee.code;
    const statusCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.classList.add('badge', `badge-${employee.status}`);
    badge.textContent = getStatusLabel(employee.status);
    statusCell.append(badge);
    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.classList.add('delete-button');
    deleteButton.dataset.code = employee.code;
    deleteButton.textContent = 'Xoá';
    deleteButton.setAttribute('aria-label', `Xoá ${employee.name}`);
    actionCell.append(deleteButton);
    row.append(
      createCell(employee.code),
      createCell(employee.name),
      createCell(employee.email),
      createCell(employee.department),
      createCell(formatDate(employee.hiredAt)),
      createCell(formatMoney(employee.salary)),
      statusCell,
      actionCell,
    );
    tableBody.append(row);
  });
}

// Tìm theo tên khi gõ (Session 04). Session 06 gộp việc này vào bộ lọc kết hợp.
function searchEmployees() {
  const keyword = document.querySelector('#search-input').value.trim().toLowerCase();
  const matchedList = employeeList.filter((employee) => employee.name.toLowerCase().includes(keyword));
  renderEmployees(matchedList);
}

function deleteEmployee(code) {
  const employee = findEmployeeByCode(employeeList, code);
  if (employee === undefined) {
    return;
  }
  const isConfirmed = confirm(`Xoá nhân viên ${employee.name} (${employee.code})?`);
  if (!isConfirmed) {
    return;
  }
  employeeList = employeeList.filter((item) => item.code !== code);
  saveEmployees(employeeList);
  searchEmployees();
}

async function loadEmployeePage() {
  const reloadButton = document.querySelector('#reload-button');
  reloadButton.disabled = true;
  showLoadStatus('Đang tải danh sách nhân viên...', false);
  try {
    if (localStorage.getItem(STORAGE_KEY) === null) {
      saveEmployees(await fetchEmployees());
    }
    employeeList = loadEmployees();
    showLoadStatus('', false);
    searchEmployees();
  } catch (error) {
    showLoadStatus(error.message, true);
  } finally {
    reloadButton.disabled = false;
  }
}

function initEmployeePage() {
  document.querySelector('#search-input').addEventListener('input', searchEmployees);
  // Event delegation: một listener cho mọi nút Xoá, kể cả nút vẽ lại sau này.
  document.querySelector('#employee-table tbody').addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-button')) {
      deleteEmployee(event.target.dataset.code);
    }
  });
  document.querySelector('#reload-button').addEventListener('click', loadEmployeePage);
  loadEmployeePage();
}

// ----- Trang Thêm nhân viên (Session 04) -----

function readEmployeeForm(form) {
  return {
    code: form.elements.code.value.trim().toUpperCase(),
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    department: form.elements.department.value,
    position: form.elements.position.value.trim(),
    hiredAt: form.elements.hiredAt.value,
    salary: Number(form.elements.salary.value),
    status: form.elements.status.value,
  };
}

function validateEmployee(employee, list) {
  const errors = {};
  if (!CODE_PATTERN.test(employee.code)) {
    errors.code = 'Mã nhân viên gồm NV và 3 chữ số, ví dụ NV006.';
  } else if (findEmployeeByCode(list, employee.code) !== undefined) {
    errors.code = 'Mã nhân viên đã được dùng.';
  }
  if (employee.name === '') {
    errors.name = 'Họ tên không được để trống.';
  }
  if (!EMAIL_PATTERN.test(employee.email)) {
    errors.email = 'Email không hợp lệ.';
  }
  if (employee.position === '') {
    errors.position = 'Chức danh không được để trống.';
  }
  if (employee.hiredAt === '') {
    errors.hiredAt = 'Hãy chọn ngày vào làm.';
  }
  if (!Number.isInteger(employee.salary) || employee.salary < 0) {
    errors.salary = 'Lương là số nguyên không âm.';
  }
  return errors;
}

function showFieldErrors(form, errors) {
  form.querySelectorAll('.field-error').forEach((errorBox) => {
    const fieldName = errorBox.dataset.field;
    errorBox.textContent = errors[fieldName] ?? '';
  });
  const firstInvalidField = Object.keys(errors)[0];
  if (firstInvalidField !== undefined) {
    form.elements[firstInvalidField].focus();
  }
}

function initAddEmployeePage() {
  const form = document.querySelector('#employee-form');
  const formMessage = document.querySelector('#form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const list = loadEmployees();
    const employee = readEmployeeForm(form);
    const errors = validateEmployee(employee, list);
    showFieldErrors(form, errors);
    if (Object.keys(errors).length > 0) {
      formMessage.textContent = '';
      return;
    }
    saveEmployees([...list, employee]);
    form.reset();
    formMessage.textContent = `Đã thêm nhân viên ${employee.code}.`;
    form.elements.code.focus();
  });
}

// ===== Session 06: các hàm bạn viết thân (xem mục 3 của đề bài trên LMS) =====

/**
 * Đọc 3 giá trị đang chọn trên thanh lọc của trang Nhân viên.
 * @returns {{ keyword: string, department: string, status: string }}
 */
function getFilterValues() {
  // TODO 3.2
}

/**
 * Lọc, sắp xếp employeeList theo thanh lọc rồi vẽ lại bảng và dòng đếm.
 * Gọi mỗi khi gõ ô tìm kiếm, đổi một ô chọn, hoặc sau khi xoá.
 */
function applyFilters() {
  // TODO 3.2
}

/**
 * Ghi dòng đếm #result-count đúng mẫu "Hiện 1/5 nhân viên.".
 * @param {number} shownCount số hàng đang hiện trong bảng
 * @param {number} totalCount số nhân viên của cả danh sách
 */
function renderResultCount(shownCount, totalCount) {
  // TODO 3.2
}

/**
 * Vẽ bảng #department-stats từ danh sách: 4 dòng phòng ban và 1 dòng Tổng.
 * @param {Array} list toàn bộ danh sách (không theo bộ lọc)
 */
function renderDepartmentStats(list) {
  // TODO 3.2
}

/**
 * Vẽ các thẻ .employee-card trong #employee-cards, mỗi nhân viên một thẻ.
 * @param {Array} list toàn bộ danh sách (không theo bộ lọc)
 */
function renderEmployeeCards(list) {
  // TODO 3.2
}

/**
 * Ghi 5 thẻ số liệu [data-stat] của trang Tổng quan từ danh sách.
 * @param {Array} list danh sách nhân viên
 */
function renderStatCards(list) {
  // TODO 3.3
}

/**
 * Vẽ bảng #overview-table của trang Tổng quan từ danh sách.
 * @param {Array} list danh sách nhân viên
 */
function renderOverviewTable(list) {
  // TODO 3.3
}

/**
 * Khởi động trang Tổng quan: lấy danh sách dùng chung (đủ 4 trạng thái), vẽ thẻ số liệu và bảng.
 */
function initDashboardPage() {
  // TODO 3.3
}

/**
 * Đọc người đang đăng nhập từ key hr-mini.user (localStorage hoặc sessionStorage).
 * @returns {{ email: string, name: string, position: string, initials: string } | null} null khi chưa đăng nhập hoặc dữ liệu hỏng
 */
function getCurrentUser() {
  // TODO 3.3
}

/**
 * Vẽ phần người dùng trong #topbar-user: đã đăng nhập thì viết tắt, họ tên, link Đăng xuất; chưa thì link Đăng nhập.
 */
function renderTopbarUser() {
  // TODO 3.3
}

/**
 * Xoá người đăng nhập khỏi cả localStorage và sessionStorage.
 */
function logout() {
  // TODO 3.3
}

/**
 * Kiểm tra email và mật khẩu với tài khoản dùng thử.
 * @param {string} email email người dùng gõ
 * @param {string} password mật khẩu người dùng gõ
 * @returns {{ email: string, name: string, position: string, initials: string } | null} thông tin để lưu (không có mật khẩu) hoặc null
 */
function findAccount(email, password) {
  // TODO 3.4
}

/**
 * Lưu người đăng nhập vào key hr-mini.user: tick Ghi nhớ thì localStorage, không tick thì sessionStorage.
 * @param {object} user kết quả của findAccount
 * @param {boolean} isRemembered ô Ghi nhớ đăng nhập có được tick không
 */
function saveCurrentUser(user, isRemembered) {
  // TODO 3.4
}

/**
 * Khởi động trang Đăng nhập: bắt sự kiện submit của #login-form.
 */
function initLoginPage() {
  // TODO 3.4
}

// ----- Khởi động theo trang -----

switch (document.body.dataset.page) {
  case 'employees':
    initEmployeePage();
    break;
  case 'add-employee':
    initAddEmployeePage();
    break;
  default:
    break;
}
