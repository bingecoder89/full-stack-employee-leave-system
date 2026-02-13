async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  });

  const result = await response.json();

  const message = document.getElementById("message");

  if (result.success) {
    message.textContent = "Login Succesfull";
  } else {
    message.textContent = "Login Failed";
  }

  if (result.success) {
    localStorage.setItem("user", JSON.stringify(result.user));
    if (result.user.role === "employee") {
      window.location.href = "employee.html";
    } else if (result.user.role === "manager") {
      window.location.href = "admin.html";
    } else {
      alert("Server Error!");
    }
  }
}

async function applyLeave() {
  const leave_type = document.getElementById("leave-type").value;
  const start_date = document.getElementById("start-date").value;
  const end_date = document.getElementById("end-date").value;
  const reason = document.getElementById("reason").value;

  const user = JSON.parse(localStorage.getItem("user"));
  const user_id = user.id;

  const response = await fetch("http://localhost:3000/apply-leave", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: user_id,
      leave_type: leave_type,
      start_date: start_date,
      end_date: end_date,
      reason: reason,
    }),
  });

  const result = await response.json();

  if (result.success) {
    await loadLeaves();
  }
}

async function loadLeaves() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "employee") {
    window.location.href = "index.html";
    return;
  }

  const user_id = user.id;

  const response = await fetch(`http://localhost:3000/get-leaves/${user_id}`);

  const result = await response.json();

  const list = document.getElementById("list");

  list.innerHTML = "";

  result.leaves.forEach((item) => {
    const li = document.createElement("li");

    li.style.listStyleType = "none";

    const startDate = new Date(item.start_date).toLocaleDateString();

    const endDate = new Date(item.end_date).toLocaleDateString();

    li.innerHTML = `Leave type: ${item.leave_type} <br> Start Date: ${startDate} <br> End Date: ${endDate} <br> Status: ${item.status}`;

    list.append(li);
  });
}

async function loadAllLeaves() {
  const response = await fetch("http://localhost:3000/get-all-leave-requests");
  const result = await response.json();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "manager") {
    window.location.href = "index.html";
    return;
  }

  const container = document.getElementById("allLeaves");
  container.innerHTML = "";

  result.leaves.forEach((item) => {
    const div = document.createElement("div");

    const startDate = new Date(item.start_date).toLocaleDateString();

    const endDate = new Date(item.end_date).toLocaleDateString();

    div.innerHTML = `
            Employee ID: ${item.user_id} <br>
            Type: ${item.leave_type} <br>
            Start: ${startDate} <br>
            End: ${endDate} <br>
            Status: ${item.status} <br>
            <button onclick="updateStatus(${item.id}, 'approved')">Approve</button>
            <button onclick="updateStatus(${item.id}, 'rejected')">Reject</button>
            <hr>
        `;

    container.appendChild(div);
  });
}

async function updateStatus(id, status) {
  await fetch("http://localhost:3000/update-leave-status", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      leave_id: id,
      status: status,
    }),
  });

  loadAllLeaves();
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

window.onload = function () {
  if (document.getElementById("list")) {
    loadLeaves();
  }

  if (document.getElementById("allLeaves")) {
    loadAllLeaves();
  }
};
