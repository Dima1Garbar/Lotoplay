const tableButtons = document.querySelectorAll(".concert__table .btn");
const heroButton =  document.getElementById("heroButton");
const form = document.getElementById('contactForm');

const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");
const modalOverlay = document.getElementById("modalOverlay");
const modalConfirm = document.getElementById("modalConfirm");

let currentEvent = "";
let modalMode = "buy";

function openModal(mode, eventName = "") {
    modalMode = mode;
    currentEvent = eventName;

    if (mode === "buy") {
        modalText.textContent = "Ви купуєте квиток на: " + eventName;
        modalConfirm.textContent = "Підтвердити";
    }

    if (mode === "select") {
        modalText.textContent = "Виберіть концерт зі списку нижче";
        modalConfirm.textContent = "Закрити";
    }

    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}


function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
    currentEvent = "";
}

heroButton.addEventListener("click", () => {

    const table = document.getElementById("concertTable");

    table.scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {
        openModal("select");
    }, 300);
});

tableButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const row = e.target.closest("tr");
        const eventName = row.querySelector(".concert__table-event").textContent;

        openModal("buy", eventName);
    });
});

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

modalConfirm.addEventListener("click", () => {

    if (modalMode === "buy" && currentEvent) {
        alert("Квиток на " + currentEvent + " успішно куплено!");
    }

    closeModal();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = {
        user: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };

    if (data.user.trim().length < 2) {
        alert("Ім'я занадто коротке");
        return;
    }

    if (data.message.trim().length < 2) {
        alert("Повідомлення занадто коротке");
        return;
    }


    const url = new URL("https://httpbin.org/get");
    url.searchParams.append("user", data.user);
    url.searchParams.append("email", data.email);
    url.searchParams.append("message", data.message);

    fetch(url, { method: 'GET' })
        .then(res => res.json())
        .then(res => {
            console.log('Відправлено!', res);
            alert('Форма успішно відправлена! Перевірте консоль для деталей.');
            form.reset(); // очищаємо форму після відправки
        })
        .catch(err => {
            console.error(err);
            alert('Сталася помилка при відправці. Спробуйте ще раз.');
        });
});