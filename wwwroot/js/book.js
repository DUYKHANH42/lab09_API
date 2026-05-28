const API_URL = "/api/book";
let deleteId = null;
function loadBooks() {
    $.ajax({
        url: API_URL,
        method: "GET",
        success: function (data) {
            renderTable(data);
        },
        error: function () {
            $("#bookTableBody").html(
                `<tr><td colspan="5" class="text-center text-danger py-3">
                    <i class="bi bi-exclamation-circle me-1"></i>Không thể tải dữ liệu!
                </td></tr>`
            );
        }
    });
}
function renderTable(books) {
    $("#bookCount").text(books.length);
    if (books.length === 0) {
        $("#bookTableBody").html(
            `<tr><td colspan="5" class="text-center text-muted py-3">Chưa có sách nào.</td></tr>`
        );
        return;
    }
    let rows = "";
    books.forEach(function (b) {
        rows += `
        <tr>
            <td class="text-center">${b.id}</td>
            <td>${escapeHtml(b.title)}</td>
            <td>${escapeHtml(b.author)}</td>
            <td class="text-end">${formatPrice(b.price)}</td>
            <td class="text-center">
                <button class="btn btn-warning btn-sm me-1" style="width:70px" onclick="editBook(${b.id})">
                    <i class="bi bi-pencil-fill"></i> Sửa
                </button>
                <button class="btn btn-danger btn-sm" style="width:70px" onclick="openDeleteModal(${b.id}, '${escapeHtml(b.title)}')">
                    <i class="bi bi-trash-fill"></i> Xóa
                </button>
            </td>
        </tr>`;
    });

    $("#bookTableBody").html(rows);
}

function addBook() {
    clearErrors();
    const book = getFormData();

    $.ajax({
        url: API_URL,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(book),
        success: function () {
            showToast("Thêm sách thành công!", "success");
            resetForm();
            loadBooks();
        },
        error: function (xhr) {
            showErrors(xhr);
        }
    });
}
function editBook(id) {
    $.ajax({
        url: `${API_URL}/${id}`,
        method: "GET",
        success: function (b) {
            $("#bookId").val(b.id);
            $("#bookTitle").val(b.title);
            $("#bookAuthor").val(b.author);
            $("#bookPrice").val(b.price);
            $("#bookTitle").focus();
        },
        error: function () {
            showToast("Không thể tải thông tin sách!", "danger");
        }
    });
}

function clearErrors() {
    $("#errTitle").text("");
    $("#errAuthor").text("");
    $("#errPrice").text("");
    $("#bookTitle, #bookAuthor, #bookPrice").removeClass("is-invalid");
}

function showErrors(xhr) {
    try {
        const json = JSON.parse(xhr.responseText);
        if (json.errors) {
            if (json.errors.Title) {
                $("#errTitle").text(json.errors.Title[0]);
                $("#bookTitle").addClass("is-invalid");
            }
            if (json.errors.Author) {
                $("#errAuthor").text(json.errors.Author[0]);
                $("#bookAuthor").addClass("is-invalid");
            }
            if (json.errors.Price) {
                $("#errPrice").text(json.errors.Price[0]);
                $("#bookPrice").addClass("is-invalid");
            }
        }
    } catch { }
}


function updateBook() {
    clearErrors();
    const id = parseInt($("#bookId").val());
    if (!id || id === 0) {
        showToast("Vui lòng chọn sách cần cập nhật!", "warning");
        return;
    }

    const book = getFormData();
    book.id = id;

    $.ajax({
        url: `${API_URL}/${id}`,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(book),
        success: function () {
            showToast("Cập nhật thành công!", "success");
            resetForm();
            loadBooks();
        },
        error: function (xhr) {
            showErrors(xhr);
        }
    });
}

function resetForm() {
    clearErrors();
    $("#bookId").val(0);
    $("#bookTitle").val("");
    $("#bookAuthor").val("");
    $("#bookPrice").val("");
}
function openDeleteModal(id, title) {
    deleteId = id;
    $("#deleteBookTitle").text(title);
    new bootstrap.Modal(document.getElementById("deleteModal")).show();
}

function confirmDelete() {
    if (!deleteId) return;

    $.ajax({
        url: `${API_URL}/${deleteId}`,
        method: "DELETE",
        success: function () {
            bootstrap.Modal.getInstance(document.getElementById("deleteModal")).hide();
            showToast("Xóa sách thành công!", "success");
            resetForm();
            loadBooks();
            deleteId = null;
        },
        error: function () {
            showToast("Xóa sách thất bại!", "danger");
        }
    });
}

function getFormData() {
    return {
        title: $("#bookTitle").val().trim(),
        author: $("#bookAuthor").val().trim(),
        price: parseFloat($("#bookPrice").val()) || 0
    };
}

function resetForm() {
    $("#bookId").val(0);
    $("#bookTitle").val("");
    $("#bookAuthor").val("");
    $("#bookPrice").val("");
}

function formatPrice(price) {
    return new Intl.NumberFormat("vi-VN").format(price);
}

function escapeHtml(str) {
    return $("<div>").text(str || "").html();
}

function parseError(xhr) {
    try {
        const json = JSON.parse(xhr.responseText);
        if (json.errors) {
            return Object.values(json.errors).flat().join(", ");
        }
        return json.message || null;
    } catch { return null; }
}

function showToast(message, type) {
    const icons = { success: "bi-check-circle-fill", danger: "bi-x-circle-fill", warning: "bi-exclamation-triangle-fill" };
    const colors = { success: "text-success", danger: "text-danger", warning: "text-warning" };
    const id = "toast_" + Date.now();

    if (!$("#toastContainer").length) {
        $("body").append(`<div id="toastContainer" class="toast-container position-fixed top-0 end-0 p-3" style="z-index:9999"></div>`);
    }

    $("#toastContainer").append(`
        <div id="${id}" class="toast align-items-center border shadow-sm" role="alert">
            <div class="d-flex">
                <div class="toast-body d-flex align-items-center gap-2">
                    <i class="bi ${icons[type] || 'bi-info-circle-fill'} ${colors[type]}"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>`);

    const el = document.getElementById(id);
    const toast = new bootstrap.Toast(el, { delay: 3000 });
    toast.show();
    el.addEventListener("hidden.bs.toast", () => el.remove());
}

// ===================== INIT =====================
$(document).ready(function () {
    loadBooks();
});
