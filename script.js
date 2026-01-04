function selectPack(robux){
    localStorage.setItem("robux",robux);
    document.getElementById("packCards").classList.add("hidden");
    document.getElementById("orderForm").classList.remove("hidden");
    document.getElementById("packInfo").innerText =
        `اخترت ${robux} Robux = ${(robux/140)*55} Coins`;
}

function sendOrder(){
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let robux = localStorage.getItem("robux");

    let user = username.value.trim();
    let contact = document.getElementById("contact").value.trim();

    if(!user || !contact){
        msg.innerText="❌ أكمل البيانات";
        return;
    }

    orders.push({
        user, robux,
        coins:(robux/140)*55,
        contact,
        status:"Pending"
    });

    localStorage.setItem("orders",JSON.stringify(orders));
    msg.innerText="✅ تم الإرسال";
}

function toggleAdmin(){
    adminPanel.classList.toggle("hidden");
}

function loginAdmin(){
    if(adminPass.value==="MOAZ109"){
        adminArea.classList.remove("hidden");
        loadOrders();
    } else alert("كلمة المرور غلط");
}

function logoutAdmin(){
    adminPanel.classList.add("hidden");
    adminArea.classList.add("hidden");
}

function loadOrders(){
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersBody.innerHTML="";
    orders.forEach((o,i)=>{
        ordersBody.innerHTML+=`
        <tr>
            <td>${i+1}</td>
            <td>${o.user}</td>
            <td>${o.robux}</td>
            <td>${o.coins}</td>
            <td>${o.contact}</td>
            <td>${o.status}</td>
            <td><button onclick="del(${i})">X</button></td>
        </tr>`;
    });
}

function del(i){
    let orders = JSON.parse(localStorage.getItem("orders"));
    orders.splice(i,1);
    localStorage.setItem("orders",JSON.stringify(orders));
    loadOrders();
}
